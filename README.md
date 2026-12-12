# صيدليتي — نظام إدارة الصيدلية

واجهة عربية RTL مرتبطة بـ Supabase لإدارة الأصناف والمخزون والمبيعات والفواتير والموردين والطلبات والموظفين.

## إعداد قاعدة Supabase

1. افتح SQL Editor في مشروع Supabase والصق محتوى `supabase/schema.sql` كاملاً ثم شغّله. ينشئ الجداول والعلاقات وسياسات RLS، بما فيها المبيعات والفواتير والموردين وسجل حركات المخزون.
2. أنشئ حساب المالك من **Authentication → Users → Add user**.
3. أنشئ سجل الصيدلية ثم ملف المالك من SQL Editor، مع استبدال البريد والاسم:

```sql
with new_pharmacy as (
  insert into public.pharmacies (name, owner_user_id)
  select 'صيدليتي', id from auth.users where email = 'owner@example.com'
  returning id, owner_user_id
)
insert into public.profiles (id, pharmacy_id, username, display_name, role)
select owner_user_id, id, 'owner', 'مالك الصيدلية', 'admin'
from new_pharmacy;
```

4. انشر وظائف الخادم من جهاز موثوق فيه Supabase CLI:

```sh
supabase login
supabase link --project-ref fmtpukjrnfcfavjbvdji
supabase functions deploy staff-admin
supabase functions deploy product-assistant
```

وظيفة الموظفين تستخدم صلاحية الإدارة داخل الخادم فقط. لا تضع `service_role` في تطبيق المتصفح أو GitHub. مفتاح `publishable` المضمّن مخصص للواجهة العامة، وتعتمد الحماية على سياسات RLS في `schema.sql`.

بعد نشر `product-assistant`، اضبط مفاتيح المزودات داخل Supabase ولا تضعها في المتصفح:

```sh
supabase secrets set GEMINI_API_KEY=المفتاح
supabase secrets set GOOGLE_CSE_API_KEY=المفتاح
supabase secrets set GOOGLE_CSE_CX=معرفمحركالبحث
```

## التشغيل المحلي

```sh
npm ci
npm run dev
```

تسجيل الدخول السحابي يتطلب إعداد SQL وإنشاء حساب المالك أولاً. لا يخزّن التطبيق بيانات المنتجات أو الطلبات محلياً؛ جلسة الدخول مؤقتة في تخزين الجلسة للمتصفح وتُجلب بيانات العمل من Supabase.

تفاصيل الجداول والصلاحيات والعلاقات في [`docs/database.md`](docs/database.md). لا يمكن تشغيل DDL على مشروع Supabase من المستودع أو المتصفح باستخدام مفتاح `publishable`؛ يجب تشغيل SQL Editor بصلاحية مالك المشروع أو استخدام Supabase CLI بعد تسجيل دخول مسؤول المشروع.

## الاستيراد والتصنيف

الاستيراد يدعم CSV وXLS وXLSX حتى 50 ميغابايت للملف، ويكتب البيانات على دفعات من 250 صفاً. اختر عناوين الأعمدة وراجع المعاينة قبل الاعتماد. لا يمكن ضمان حجم غير محدود أو قبول أي صيغة عشوائية. تصنيف الوصفة والتبريد لا يُخمن؛ يحتاج قيمة صريحة من ملف الوزارة أو مراجعة مسؤول الصيدلية.

تسجيل البيع ينشئ فاتورة تلقائياً، ويخصم المخزون ويسجل حركة تدقيق ضمن معاملة PostgreSQL واحدة. لا تحذف المبيعات والفواتير؛ استخدم إلغاء البيع لإرجاع الكمية مع الاحتفاظ بالسجل. بيانات العمل لا تُخزن محلياً؛ تحتفظ الجلسة فقط برمز الدخول في `sessionStorage`.

قراءة الوصفات تكتمل عبر وظيفة Supabase `product-assistant` ومفتاح Gemini السري. جلب صور العبوة يتطلب Google Programmable Search أو مزوداً مضبوطاً سرياً في الخادم.
