import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const allowedPermissions = new Set([
  "products.read",
  "products.write",
  "inventory.write",
  "imports.write",
  "orders.write",
  "prescriptions.read",
  "suppliers.read",
  "suppliers.write",
  "sales.read",
  "sales.write",
  "invoices.read",
  "invoices.write",
]);

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const authorization = request.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) return json({ error: "Authentication required" }, 401);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !anonKey || !serviceRoleKey) {
    return json({ error: "Staff management function is not configured" }, 500);
  }

  const token = authorization.slice("Bearer ".length);
  const authClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: { user }, error: authError } = await authClient.auth.getUser();
  if (authError || !user) return json({ error: "Invalid session" }, 401);

  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: caller, error: callerError } = await adminClient
    .from("profiles")
    .select("pharmacy_id, role, is_active")
    .eq("id", user.id)
    .single();
  if (callerError || !caller?.is_active || caller.role !== "admin") {
    return json({ error: "Administrator access required" }, 403);
  }

  let input: Record<string, unknown>;
  try {
    input = await request.json();
  } catch {
    return json({ error: "Invalid JSON body" }, 400);
  }

  const action = input.action;
  if (action === "create") {
    const displayName = String(input.display_name ?? "").trim();
    const username = String(input.username ?? "").trim().toLowerCase();
    const password = String(input.password ?? "");
    const phone = String(input.phone ?? "").replace(/\D/g, "");
    const email = String(input.email ?? "").trim().toLowerCase();
    const safeUsername = /^[a-z0-9._-]{3,32}$/.test(username);
    if (!displayName || !safeUsername || password.length < 10) {
      return json({ error: "Name, valid username, and a password of at least 10 characters are required" }, 400);
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ error: "Email address is invalid" }, 400);
    }

    const permissionsInput = input.permissions;
    const permissions: Record<string, boolean> = {};
    if (permissionsInput && typeof permissionsInput === "object") {
      for (const [key, value] of Object.entries(permissionsInput)) {
        if (allowedPermissions.has(key)) permissions[key] = value === true;
      }
    }
    const loginEmail = `${username}@no-email.internal`;
    const { data: created, error: createError } = await adminClient.auth.admin.createUser({
      email: loginEmail,
      password,
      email_confirm: true,
      user_metadata: { display_name: displayName, username },
    });
    if (createError || !created.user) return json({ error: createError?.message ?? "Could not create account" }, 400);

    const { error: profileError } = await adminClient.from("profiles").insert({
      id: created.user.id,
      pharmacy_id: caller.pharmacy_id,
      username,
      display_name: displayName,
      phone: phone || null,
      contact_email: email || null,
      role: "staff",
      permissions,
    });
    if (profileError) {
      await adminClient.auth.admin.deleteUser(created.user.id);
      return json({ error: profileError.message }, 400);
    }
    return json({ id: created.user.id, username, phone, email: email || null });
  }

  if (action === "update") {
    const id = String(input.id ?? "");
    const displayName = String(input.display_name ?? "").trim();
    const phone = String(input.phone ?? "").replace(/\D/g, "");
    const email = String(input.email ?? "").trim().toLowerCase();
    const password = String(input.password ?? "");
    const permissionsInput = input.permissions;
    if (!id || !displayName) return json({ error: "Staff id and name are required" }, 400);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ error: "Email address is invalid" }, 400);
    }
    if (password && password.length < 10) {
      return json({ error: "Password must contain at least 10 characters" }, 400);
    }
    const { data: target, error: targetError } = await adminClient
      .from("profiles")
      .select("id")
      .eq("id", id)
      .eq("pharmacy_id", caller.pharmacy_id)
      .eq("role", "staff")
      .single();
    if (targetError || !target) return json({ error: "Staff account not found" }, 404);

    const permissions: Record<string, boolean> = {};
    if (permissionsInput && typeof permissionsInput === "object") {
      for (const [key, value] of Object.entries(permissionsInput)) {
        if (allowedPermissions.has(key)) permissions[key] = value === true;
      }
    }
    const { error } = await adminClient.from("profiles").update({
      display_name: displayName,
      phone: phone || null,
      contact_email: email || null,
      permissions,
      is_active: input.is_active !== false,
    }).eq("id", id);
    if (error) return json({ error: error.message }, 400);
    if (password) {
      const { error: passwordError } = await adminClient.auth.admin.updateUserById(id, { password });
      if (passwordError) return json({ error: passwordError.message }, 400);
    }
    return json({ id, updated: true });
  }

  return json({ error: "Unsupported action" }, 400);
});
