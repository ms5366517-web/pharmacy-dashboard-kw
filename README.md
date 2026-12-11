# صيدليتي — نظام إدارة الصيدلية

واجهة عربية RTL لإدارة أصناف الصيدلية والأسعار والمخزون والصلاحية ورفع ملفات MOH/المخزون، مع صلاحيات موظفين وقائمة جانبية منزلقة.

## إعداد قاعدة Supabase

1. افتح SQL Editor في مشروع Supabase والصق محتوى `supabase/schema.sql` ثم شغّله.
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

4. انشر وظيفة إدارة حسابات الموظفين من جهاز موثوق فيه Supabase CLI:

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

تسجيل الدخول السحابي يتطلب إعداد SQL وإنشاء حساب المالك أولاً. خيار «استعراض واجهة تجريبية» يستخدم بيانات محلية غير حقيقية ولا يزامنها.

## الاستيراد والتصنيف

الاستيراد يدعم CSV وXLS وXLSX حتى 50 ميغابايت للملف، ويكتب البيانات على دفعات من 250 صفاً. اختر عناوين الأعمدة وراجع المعاينة قبل الاعتماد. لا يمكن ضمان حجم غير محدود أو قبول أي صيغة عشوائية. تصنيف الوصفة والتبريد لا يُخمن؛ يحتاج قيمة صريحة من ملف الوزارة أو مراجعة مسؤول الصيدلية. صور المنتجات لا تُجلب عشوائياً.

قراءة الوصفات تكتمل عبر وظيفة Supabase `product-assistant` ومفتاح Gemini السري. جلب صور العبوة يتطلب Google Programmable Search أو مزود آخر مضبوط سرياً في الخادم؛ لا تُقبل نتيجة عشوائية دون مراجعة المستخدم.
