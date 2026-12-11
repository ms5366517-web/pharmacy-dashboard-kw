import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://fmtpukjrnfcfavjbvdji.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_sgO3oZK3IDFvm3YMBZ6M8g__Dwmc49w';
const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

const icons = {
  logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="9"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  package: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21 8-9-5-9 5 9 5 9-5Z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 16V4m0 0L7 9m5-5 5 5"/><path d="M5 20h14"/></svg>',
  people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.4-2.8 2.8-1.4-1.4-.1-.1a2 2 0 0 0-2.2.9l-.1.2v2h-4v-2l-.1-.2a2 2 0 0 0-2.2-.9l-.1.1-1.4 1.4-2.8-2.8 1.4-1.4.1-.1a2 2 0 0 0-.9-2.2l-.2-.1h-2v-4h2l.2-.1a2 2 0 0 0 .9-2.2l-.1-.1L3.7 5l2.8-2.8 1.4 1.4.1.1a2 2 0 0 0 2.2-.9l.1-.2v-2h4v2l.1.2a2 2 0 0 0 2.2.9l.1-.1 1.4-1.4L21 5l-1.4 1.4-.1.1a2 2 0 0 0 .9 2.2l.2.1h2v4h-2l-.2.1a2 2 0 0 0-.9 2.1Z"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.5 5 16 7h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3l1.5-2h5Z"/><circle cx="12" cy="13" r="3"/></svg>',
  clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 10h6M9 14h6"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 6-12 12M6 6l12 12"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m10 17 5-5-5-5M15 12H3"/><path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m10.3 3.9-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3l-8-14a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4m0 4h.01"/></svg>',
  store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10h18l-2-7H5l-2 7ZM5 10v11h14V10M9 21v-7h6v7"/></svg>',
  image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>'
};

const permissionsList = [
  ['products.read', 'مشاهدة الأصناف والأسعار'],
  ['products.write', 'إضافة وتعديل الأصناف والمخزون'],
  ['imports.write', 'رفع ملفات الوزارة والمخزون'],
  ['orders.write', 'تسجيل ومتابعة طلبات العملاء'],
  ['prescriptions.read', 'استخدام قارئ الوصفات']
];
const categoriesDefault = ['أدوية', 'سكن كير', 'تجميل', 'مستلزمات طبية', 'فيتامينات ومكملات', 'غير مصنف'];
const demoProducts = [
  { id: 'demo-1', name: 'باراسيتامول 500 مجم', active_ingredient: 'Paracetamol', barcode: '6281000011012', price: 1.2, quantity: 36, category: 'أدوية', requires_prescription: false, refrigerated: false, expiry_date: '2027-12-01', image_url: '' },
  { id: 'demo-2', name: 'أموكسيسيلين 500 مجم', active_ingredient: 'Amoxicillin', barcode: '6281000011029', price: 2.85, quantity: 18, category: 'أدوية', requires_prescription: true, refrigerated: false, expiry_date: '2027-04-15', image_url: '' },
  { id: 'demo-3', name: 'إنسولين جلارجين', active_ingredient: 'Insulin Glargine', barcode: '6281000011036', price: 8.75, quantity: 4, category: 'أدوية', requires_prescription: true, refrigerated: true, expiry_date: '2026-09-10', image_url: '' },
  { id: 'demo-4', name: 'مرطب سيراميد للبشرة', active_ingredient: '', barcode: '', price: 6.5, quantity: 12, category: 'سكن كير', requires_prescription: false, refrigerated: false, expiry_date: '', image_url: '' }
];
const defaultSettings = {
  name: 'صيدليتي',
  englishName: 'My Pharmacy',
  description: 'إدارة صيدلية متكاملة',
  primaryColor: '#0e9289',
  categories: categoriesDefault
};
const state = {
  session: null,
  profile: null,
  pharmacy: null,
  demo: false,
  route: 'home',
  history: ['home'],
  drawer: false,
  products: [],
  orders: [],
  staff: [],
  settings: { ...defaultSettings },
  uploadTab: 'moh',
  importDraft: null,
  importWorker: null,
  editingProduct: null,
  editingStaff: null,
  prescriptionFile: null,
  prescriptionLoading: false,
  prescriptionResult: null
};
let productRefreshTimer;
let ordersRefreshTimer;
const app = document.querySelector('#app');
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const safeColor = value => /^#[0-9a-f]{6}$/i.test(String(value || '')) ? value : defaultSettings.primaryColor;
const safeHttpUrl = value => {
  try {
    const url = new URL(String(value));
    return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
};
const money = value => `${Number(value || 0).toFixed(3)} د.ك`;
const isAdmin = () => state.demo || state.profile?.role === 'admin';
const can = permission => state.demo || isAdmin() || state.profile?.permissions?.[permission] === true;
const flash = (message, type = 'success') => {
  const toast = document.querySelector('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  window.clearTimeout(flash.timeout);
  flash.timeout = window.setTimeout(() => toast.classList.remove('show'), 3500);
};
const saveDemo = () => {
  localStorage.setItem('pharmacy-demo-products', JSON.stringify(state.products));
  localStorage.setItem('pharmacy-demo-settings', JSON.stringify(state.settings));
  localStorage.setItem('pharmacy-demo-staff', JSON.stringify(state.staff));
  localStorage.setItem('pharmacy-demo-orders', JSON.stringify(state.orders));
};

function loginView(error = '') {
  return `<div class="login-page" dir="rtl">
    <div class="login-brand"><span class="brand-icon">${icons.logo}</span><div><strong>${escapeHtml(state.settings.name)}</strong><small>${escapeHtml(state.settings.description)}</small></div></div>
    <section class="login-card">
      <div class="login-mark">${icons.logo}</div>
      <h1>تسجيل الدخول</h1><p>أدخل بيانات حساب الصيدلية للمتابعة</p>
      ${error ? `<div class="notice error">${escapeHtml(error)}</div>` : ''}
      <form id="loginForm">
        <label class="field-label">اسم المستخدم<input name="identity" required autocomplete="username" placeholder="اسم المستخدم"></label>
        <label class="field-label">كلمة المرور<input name="password" type="password" required autocomplete="current-password" placeholder="كلمة المرور"></label>
        <button class="btn primary full" type="submit">تسجيل الدخول</button>
      </form>
      <button class="text-btn demo-entry" data-action="demo">استعراض واجهة تجريبية ببيانات غير حقيقية</button>
      <div class="login-note">البيانات الحقيقية متاحة فقط بعد إعداد قاعدة بيانات الصيدلية وصلاحياتها.</div>
    </section>
  </div>`;
}

function navItems() {
  const items = [
    ['home', 'الرئيسية والبحث', icons.home, true],
    ['medications', 'قسم الأدوية', icons.package, can('products.read')],
    ['skincare', 'قسم سكن كير', icons.package, can('products.read')],
    ['other', 'منتجات أخرى', icons.store, can('products.read')],
    ['products', 'جميع الأصناف والمخزون', icons.package, can('products.read')],
    ['prescription', 'قارئ الوصفات', icons.camera, can('prescriptions.read')],
    ['orders', 'طلبات العملاء', icons.clipboard, can('orders.write')],
    ['upload-moh', 'رفع ملف وزارة الصحة', icons.upload, can('imports.write')],
    ['upload-inventory', 'رفع ملف منتجات الصيدلية', icons.upload, can('imports.write')],
    ['staff', 'الموظفون والصلاحيات', icons.people, isAdmin()],
    ['settings', 'الإعدادات والتصميم', icons.settings, isAdmin()]
  ];
  return items.filter(item => item[3]).map(([route, label, icon]) =>
    `<button class="nav-link ${state.route === route ? 'active' : ''}" data-route="${route}">${icon}<span>${label}</span>${icons.back}</button>`
  ).join('');
}

function appShell(content) {
  const initial = (state.profile?.display_name || 'م').trim().slice(0, 1);
  return `<div class="app-shell" style="--brand:${safeColor(state.settings.primaryColor)}" dir="rtl">
    <div class="drawer-scrim ${state.drawer ? 'visible' : ''}" data-action="close-drawer"></div>
    <aside class="drawer ${state.drawer ? 'open' : ''}" id="drawer">
      <div class="drawer-top"><div class="brand-icon">${icons.logo}</div><div class="drawer-brand"><strong>${escapeHtml(state.settings.name)}</strong><small>${escapeHtml(state.settings.englishName)}</small></div><button class="icon-btn close-drawer" data-action="close-drawer">${icons.close}</button></div>
      <div class="role-card"><span class="role-icon">${icons.settings}</span><div><strong>${escapeHtml(state.profile?.display_name || 'مالك الصيدلية')}</strong><small>${isAdmin() ? 'مالك الصيدلية — جميع الصلاحيات' : 'موظف الصيدلية'}</small></div></div>
      <div class="drawer-caption">التنقل</div><nav class="drawer-nav">${navItems()}</nav>
      <div class="drawer-bottom"><div class="account-row"><div class="avatar">${escapeHtml(initial)}</div><div><strong>${escapeHtml(state.profile?.display_name || 'وضع تجريبي')}</strong><small>${state.demo ? 'بيانات محلية تجريبية' : escapeHtml(state.profile?.username || '')}</small></div></div><button class="logout-link" data-action="logout">${icons.logout}<span>تسجيل الخروج</span></button></div>
    </aside>
    <header class="mobile-header">
      <div class="mobile-nav-start"><button class="menu-button" data-action="open-drawer">${icons.menu}<span>القائمة</span></button><button class="mobile-back" data-action="back" aria-label="رجوع">${icons.back}</button></div>
      <button class="brand-mini" data-route="home"><span class="brand-icon">${icons.logo}</span><span><strong>${escapeHtml(state.settings.name)}</strong><small>${escapeHtml(state.settings.description)}</small></span></button>
      <button class="search-top" data-route="home" aria-label="بحث">${icons.search}</button>
    </header>
    <main class="main-content">
      <header class="desktop-topbar">
        <div class="page-heading"><button class="back-button" data-action="back" title="رجوع">${icons.back}</button><div><h1>${pageTitle()}</h1><p>${pageSubtitle()}</p></div></div>
        <div class="top-tools"><span class="sync-state ${state.demo ? 'local' : ''}"><i></i>${state.demo ? 'وضع تجريبي' : 'متصل'}</span><button class="icon-btn" data-action="open-drawer" aria-label="القائمة">${icons.menu}</button></div>
      </header>
      ${state.demo ? `<div class="demo-banner">هذه معاينة ببيانات تجريبية؛ التعديلات لا تنتقل إلى أجهزة الموظفين.</div>` : ''}
      <section class="page-content">${content}</section>
    </main>
    <nav class="bottom-nav">
      ${[['home','الرئيسية',icons.home,true],['products','الأصناف',icons.package,can('products.read')],['prescription','ماسح',icons.camera,can('prescriptions.read')],['orders','الطلبات',icons.clipboard,can('orders.write')]].filter(item => item[3]).map(([route,label,icon])=>`<button class="${state.route===route?'active':''}" data-route="${route}">${icon}<span>${label}</span></button>`).join('')}
      <button data-action="open-drawer">${icons.menu}<span>القائمة</span></button>
    </nav>
    <div id="toast" class="toast" role="status"></div>
  </div>`;
}

function pageTitle() {
  return ({ home: 'الرئيسية والبحث', medications: 'قسم الأدوية', skincare: 'قسم سكن كير', other: 'منتجات أخرى', products: 'جميع الأصناف والمخزون', productForm: state.editingProduct ? 'تعديل صنف' : 'إضافة صنف', prescription: 'قارئ الوصفات الطبية', orders: 'طلبات العملاء', orderForm: 'تسجيل طلب عميل', upload: 'استيراد الملفات', 'upload-moh': 'رفع ملف وزارة الصحة', 'upload-inventory': 'رفع ملف منتجات الصيدلية', staff: 'الموظفون والصلاحيات', settings: 'الإعدادات والتصميم' })[state.route] || 'صيدليتي';
}
function pageSubtitle() {
  return ({ home: 'بحث سريع ومتابعة حركة الصيدلية', medications: 'الأصناف الدوائية والأسعار والمخزون', skincare: 'العناية بالبشرة والعناية الشخصية', other: 'التجميل والمستلزمات والفيتامينات', products: 'الأسعار والكميات والصلاحية والتصنيف', productForm: 'تحرير بيانات الصنف ومعلومات التخزين', prescription: 'التقاط وصفة ومراجعتها مع الصيدلي', orders: 'حجز سريع أو طلب توصيل', orderForm: 'سجّل تفاصيل طلب العميل', upload: 'تحديث بيانات الوزارة ومخزون الصيدلية', 'upload-moh': 'تسعيرة وتصنيف وزارة الصحة الكويتية', 'upload-inventory': 'استيراد أصناف صيدليتك على دفعات', staff: 'إنشاء حساب الموظف وتحديد ما يستطيع الوصول إليه', settings: 'هوية التطبيق والأقسام وبيانات التواصل' })[state.route] || '';
}

function dateUntil(expiry) {
  if (!expiry) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((new Date(`${expiry}T00:00:00`) - today) / 86400000);
}
function productStatus(product) {
  if (Number(product.quantity || 0) <= 0) return ['نفد المخزون', 'out'];
  if (Number(product.quantity) <= 5) return ['كمية منخفضة', 'low'];
  return ['متوفر', 'ok'];
}
function productTag(product) {
  if (product.refrigerated === true) return '<span class="tag cold">ثلاجة 2–8°م</span>';
  if (product.requires_prescription === true) return '<span class="tag rx">بوصفة طبية</span>';
  if (product.requires_prescription === false) return '<span class="tag otc">صرف حر OTC</span>';
  return '<span class="tag unknown">غير محدد — راجع MOH</span>';
}
function productImage(product) {
  const imageUrl = safeHttpUrl(product.image_url);
  return imageUrl
    ? `<img class="product-photo" src="${escapeHtml(imageUrl)}" alt="" loading="lazy">`
    : `<div class="product-placeholder">${icons.package}</div>`;
}
function expiryLabel(product) {
  const days = dateUntil(product.expiry_date);
  if (days === null || Number.isNaN(days)) return '<span class="expiry none">غير مسجل</span>';
  if (days < 0) return `<span class="expiry expired">منتهي منذ ${Math.abs(days)} يوم</span>`;
  if (days <= 90) return `<span class="expiry soon">خلال ${days} يوم</span>`;
  return `<span class="expiry">${escapeHtml(product.expiry_date)}</span>`;
}
function homeView() {
  const search = new URLSearchParams(location.hash.split('?')[1] || '').get('q') || '';
  const low = state.products.filter(p => Number(p.quantity) <= 5).length;
  const expiredSoon = state.products.filter(p => {
    const days = dateUntil(p.expiry_date);
    return days !== null && days <= 90;
  }).length;
  const categories = [...new Set(state.products.map(p => p.category).filter(Boolean))].slice(0, 6);
  return `<section class="hero-search">
      <span class="hero-greeting">مرحباً ${escapeHtml(state.profile?.display_name || 'بك')} — ${escapeHtml(state.settings.name)}</span>
      <h2>ابحث عن دواء أو أي صنف</h2>
      <label class="hero-input">${icons.search}<input id="homeSearch" value="${escapeHtml(search)}" placeholder="اكتب جزءاً من اسم الدواء أو الباركود"></label>
      <div class="hero-helper">بحث بالاسم أو المادة الفعالة أو الباركود • الأسعار بالدينار الكويتي</div>
    </section>
    <div class="quick-actions">
      <button class="quick-card" data-route="products"><span class="quick-icon teal">${icons.store}</span><strong>منتجات صيدليتي</strong></button>
      ${can('products.write') ? `<button class="quick-card" data-route="productForm"><span class="quick-icon orange">${icons.plus}</span><strong>إضافة صنف</strong></button>` : ''}
      ${can('prescriptions.read') ? `<button class="quick-card" data-route="prescription"><span class="quick-icon blue">${icons.camera}</span><strong>تصوير وصفة</strong></button>` : ''}
      ${can('imports.write') ? `<button class="quick-card" data-route="upload-inventory"><span class="quick-icon green">${icons.upload}</span><strong>استيراد ملفات</strong></button>` : ''}
    </div>
    <div class="metric-row">
      <div class="metric-card"><span>الأصناف</span><strong>${state.products.length.toLocaleString('ar-KW')}</strong></div>
      <div class="metric-card warning"><span>نواقص المخزون</span><strong>${low.toLocaleString('ar-KW')}</strong></div>
      <div class="metric-card ${expiredSoon ? 'danger' : ''}"><span>منتهية أو تنتهي خلال 90 يوماً</span><strong>${expiredSoon.toLocaleString('ar-KW')}</strong></div>
    </div>
    ${categories.length ? `<section class="section-block"><div class="section-title"><div><h3>الأقسام</h3><p>تصفح أصناف كل قسم</p></div><button class="link-btn" data-route="products">كل الأصناف ${icons.back}</button></div><div class="category-grid">${categories.map((category, i) => `<button class="category-card" data-action="filter-category" data-category="${escapeHtml(category)}"><span class="category-icon color-${i % 5}">${icons.package}</span><span><strong>${escapeHtml(category)}</strong><small>${state.products.filter(p => p.category === category).length} صنف</small></span></button>`).join('')}</div></section>` : ''}
    <section class="section-block"><div class="section-title"><div><h3>الأصناف المطابقة</h3><p>المخزون والتصنيف المعتمد</p></div><button class="link-btn" data-route="products">عرض الكل ${icons.back}</button></div>${productTable(state.products.filter(p => !search || `${p.name} ${p.active_ingredient || ''} ${p.barcode || ''}`.toLowerCase().includes(search.toLowerCase())).slice(0, 6), false)}</section>`;
}
function productTable(products, withActions = true) {
  if (!products.length) return `<div class="empty-state">${icons.package}<strong>لا توجد أصناف مسجلة بعد</strong><span>أضف صنفاً أو استورد ملف مخزونك.</span>${can('products.write') ? '<button class="btn primary" data-route="productForm">إضافة أول صنف</button>' : ''}</div>`;
  return `<div class="table-wrap"><table class="data-table"><thead><tr><th>الصنف</th><th>السعر</th><th>الكمية</th><th>التصنيف</th><th>الصلاحية</th>${withActions ? '<th>إجراءات</th>' : ''}</tr></thead><tbody>${products.map(p => {
    const status = productStatus(p);
    return `<tr><td><div class="product-cell">${productImage(p)}<div><strong>${escapeHtml(p.name)}</strong><small>${escapeHtml(p.active_ingredient || p.barcode || 'لا توجد مادة فعالة مسجلة')}</small></div></div></td><td class="price-cell">${money(p.price)}</td><td><span class="stock ${status[1]}">${Number(p.quantity || 0)} <small>${status[0]}</small></span></td><td>${productTag(p)}</td><td>${expiryLabel(p)}</td>${withActions ? `<td><button class="row-edit" data-action="edit-product" data-id="${escapeHtml(p.id)}" ${can('products.write') ? '' : 'disabled'}>تعديل</button></td>` : ''}</tr>`;
  }).join('')}</tbody></table></div>`;
}
function productsView() {
  const categoryMap = {
    medications: { title: 'قسم الأدوية', match: p => p.category === 'أدوية' },
    skincare: { title: 'قسم سكن كير', match: p => p.category === 'سكن كير' || p.category === 'تجميل' },
    other: { title: 'منتجات أخرى', match: p => p.category !== 'أدوية' && p.category !== 'سكن كير' && p.category !== 'تجميل' }
  };
  const categoryPage = categoryMap[state.route];
  const categoryProducts = categoryPage
    ? state.products.filter(categoryPage.match)
    : state.products;
  return `<div class="page-tools"><label class="search-field">${icons.search}<input id="productSearch" placeholder="ابحث بالاسم أو المادة أو الباركود"></label><select id="categoryFilter" class="select-control"><option value="">${categoryPage ? escapeHtml(categoryPage.title) : 'كل الأقسام'}</option>${state.settings.categories.map(c => `<option>${escapeHtml(c)}</option>`).join('')}</select>${can('products.write') ? `<button class="btn primary" data-route="productForm">${icons.plus}<span>إضافة صنف</span></button>` : ''}</div>
    <div class="info-banner">${icons.alert}<span>التصنيف الدوائي يحتاج بيانات MOH مؤكدة. القيم غير المحددة لا تُخمّن تلقائياً.</span></div>
    <section id="productsTable">${productTable(categoryProducts)}</section>`;
}
function productFormView() {
  const p = state.editingProduct || {};
  const categories = [...new Set([...state.settings.categories, p.category].filter(Boolean))];
  const choice = (value, label) => `<option value="${value}" ${String(p.requires_prescription) === value ? 'selected' : ''}>${label}</option>`;
  return `<form class="form-card" id="productForm">
    <div class="section-title"><div><h3>${p.id ? 'تعديل بيانات الصنف' : 'إضافة صنف جديد'}</h3><p>البيانات التنظيمية لا تُستنتج من الصورة أو الاسم وحدهما.</p></div></div>
    <div class="form-grid">
      <label class="field-label">اسم الصنف *<input name="name" required value="${escapeHtml(p.name)}"></label>
      <label class="field-label">المادة الفعالة<input name="active_ingredient" value="${escapeHtml(p.active_ingredient)}"></label>
      <label class="field-label">الباركود<input name="barcode" inputmode="numeric" value="${escapeHtml(p.barcode)}"></label>
      <label class="field-label">القسم<select name="category">${categories.map(c => `<option ${p.category === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}</select></label>
      <label class="field-label">السعر (د.ك)<input name="price" type="number" step="0.001" min="0" value="${p.price ?? ''}"></label>
      <label class="field-label">الكمية المتوفرة<input name="quantity" type="number" step="1" min="0" value="${p.quantity ?? 0}"></label>
      <label class="field-label">التصنيف حسب MOH<select name="requires_prescription">${choice('null', 'غير محدد — يحتاج مراجعة')}${choice('true', 'يصرف بوصفة طبية')}${choice('false', 'صرف حر OTC')}</select></label>
      <label class="field-label">حفظ مبرد<select name="refrigerated"><option value="null" ${p.refrigerated == null ? 'selected' : ''}>غير محدد</option><option value="true" ${p.refrigerated === true ? 'selected' : ''}>نعم — 2 إلى 8°م</option><option value="false" ${p.refrigerated === false ? 'selected' : ''}>لا</option></select></label>
      <label class="field-label">تاريخ انتهاء الصلاحية<input name="expiry_date" type="date" value="${escapeHtml(p.expiry_date)}"></label>
      <label class="field-label">رابط صورة موثوقة<input id="productImageUrl" name="image_url" type="url" placeholder="رابط صورة المنتج من مصدر موثوق" value="${escapeHtml(p.image_url)}"></label>
      <div class="image-actions"><button class="btn secondary" type="button" data-action="fetch-product-image">${icons.image}<span>جلب صورة عالية الدقة بالباركود/الاسم</span></button></div>
      <label class="field-label file-field">رفع صورة العبوة الأصلية<input name="image_file" type="file" accept="image/jpeg,image/png,image/webp"><small>يُفضّل رفع صورة العبوة الأصلية أو اختيار نتيجة تجارية موثوقة جغرافياً.</small></label>
    </div>
    <div class="form-actions"><button class="btn primary" type="submit">${icons.save}<span>حفظ الصنف</span></button><button class="btn secondary" type="button" data-action="back">إلغاء</button></div>
  </form>`;
}
function uploadView() {
  if (state.route === 'upload-moh') state.uploadTab = 'moh';
  if (state.route === 'upload-inventory') state.uploadTab = 'inventory';
  return `<div class="upload-tabs"><button class="upload-tab ${state.uploadTab === 'moh' ? 'active' : ''}" data-action="upload-tab" data-tab="moh">ملف وزارة الصحة MOH</button><button class="upload-tab ${state.uploadTab === 'inventory' ? 'active' : ''}" data-action="upload-tab" data-tab="inventory">ملف منتجات الصيدلية</button></div>
    <div class="upload-explainer"><strong>${state.uploadTab === 'moh' ? 'تسعيرة وتصنيف وزارة الصحة' : 'مخزون وأصناف صيدليتي'}</strong><p>${state.uploadTab === 'moh' ? 'استورد السعر الرسمي وتصنيف الوصفة والتخزين. البيانات غير الموجودة في الملف ستبقى كما هي.' : 'استورد أسماء الأصناف والكميات والأسعار والباركود والصلاحية والأقسام.'}</p></div>
    <label class="dropzone" id="dropzone">${icons.upload}<strong>اسحب الملف هنا أو اختره من جهازك</strong><span>CSV أو XLSX أو XLS • حتى 50 ميغابايت • تُعالج الصفوف على دفعات</span><input id="importFile" type="file" accept=".csv,.xlsx,.xls,text/csv,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"></label>
    <div id="importPreview">${state.importDraft ? importPreviewView() : ''}</div>
    <div class="info-banner safe-note">${icons.alert}<span>لا يمكن قبول أي صيغة عشوائية أو حجم غير محدود بأمان؛ الصيغ المدعومة أعلاه، والملفات الكبيرة جداً تُقسّم قبل رفعها.</span></div>`;
}
const importFields = [
  ['name', 'اسم الصنف', ['اسم الصنف','الصنف','اسم المنتج','الاسم التجاري','name','product','product name','drug name']],
  ['ingredient', 'المادة الفعالة', ['المادة الفعالة','الماده الفعاله','active ingredient','ingredient']],
  ['barcode', 'الباركود', ['الباركود','باركود','barcode','ean']],
  ['price', 'السعر', ['السعر','سعر البيع','retail price','price','retail_price_kd']],
  ['quantity', 'الكمية', ['الكمية','الرصيد','المخزون','quantity','stock','qty']],
  ['category', 'القسم', ['القسم','التصنيف','الفئة','category','department']],
  ['rx', 'يتطلب وصفة', ['بوصفة','وصفة طبية','يتطلب وصفة','prescription','rx']],
  ['cold', 'دواء مبرد', ['ثلاجة','مبرد','يحفظ مبرد','refrigerated','cold chain']],
  ['expiry', 'تاريخ الانتهاء', ['الصلاحية','انتهاء','تاريخ الانتهاء','expiry','expiry date']]
];
function guessColumn(headers, candidates) {
  const normalize = value => String(value).trim().toLowerCase().replace(/[\s_\-()]/g, '');
  return headers.find(h => candidates.some(c => normalize(h).includes(normalize(c)))) || '';
}
function importPreviewView() {
  const draft = state.importDraft;
  if (!draft) return '';
  const option = (field, title, guessed) => `<label class="mapping-item"><span>${title}</span><select data-map="${field}"><option value="">— تجاهل —</option>${draft.headers.map(h => `<option value="${escapeHtml(h)}" ${h === guessed ? 'selected' : ''}>${escapeHtml(h)}</option>`).join('')}</select></label>`;
  return `<section class="form-card import-preview"><div class="section-title"><div><h3>مراجعة ومطابقة الأعمدة</h3><p>${escapeHtml(draft.fileName)} • ${draft.rowCount.toLocaleString('ar-KW')} صف</p></div><button class="text-btn" data-action="clear-import">إلغاء الملف</button></div>
      <div class="mapping-grid">${importFields.map(([key,title,aliases])=>option(key,title,guessColumn(draft.headers,aliases))).join('')}</div>
      <div class="preview-sample"><strong>معاينة أول صفوف</strong><div class="table-wrap"><table class="data-table compact"><thead><tr>${draft.headers.slice(0,5).map(h=>`<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${draft.sample.map(row=>`<tr>${draft.headers.slice(0,5).map(h=>`<td>${escapeHtml(row[h])}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>
      <div class="import-progress" id="importProgress" hidden><div class="progress-track"><i></i></div><span></span></div>
      <button class="btn primary" data-action="run-import">${icons.upload}<span>اعتماد الاستيراد على دفعات</span></button>
    </section>`;
}
function prescriptionView() {
  const result = state.prescriptionResult;
  return `<section class="form-card prescription-card"><div class="section-title"><div><h3>قارئ الوصفات الطبية</h3><p>التقاط صورة أو اختيار ملف للمراجعة</p></div></div>
      <label class="rx-drop">${icons.camera}<strong>${state.prescriptionFile ? escapeHtml(state.prescriptionFile.name) : 'التقط الوصفة أو اختر صورة عالية الدقة'}</strong><span>JPG أو PNG أو WebP</span><input id="rxFile" type="file" accept="image/jpeg,image/png,image/webp" capture="environment"></label>
      ${state.prescriptionFile && state.prescriptionFile.type.startsWith('image/') ? `<img class="rx-preview" src="${URL.createObjectURL(state.prescriptionFile)}" alt="معاينة صورة الوصفة">` : ''}
      ${state.prescriptionFile ? `<button class="btn primary full" data-action="analyze-prescription" ${state.prescriptionLoading ? 'disabled' : ''}>${icons.camera}<span>${state.prescriptionLoading ? 'جارِ قراءة الصورة بدقة...' : 'قراءة الوصفة ومطابقتها مع المخزون'}</span></button>` : ''}
      ${state.prescriptionLoading ? '<div class="info-banner">جارِ إرسال الصورة إلى خدمة الرؤية المُعتمدة ومراجعة النتائج محلياً.</div>' : ''}
      ${result ? `<div class="prescription-results"><strong>نتائج المطابقة</strong>${result.map(item => `<div class="rx-result"><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.status)}${item.match ? ` — ${escapeHtml(item.match.name)} بسعر ${money(item.match.price)} ` : ''}</span></div>`).join('')}</div>` : ''}
      <div class="safety-banner">${icons.alert}<strong>تنبيه: يُمنع صرف أي وصفة قبل مراجعة واعتماد الصيدلي المناوب.</strong></div>
    </section>`;
}
function ordersView() {
  const rows = state.orders;
  return `<div class="page-tools"><div><h2 class="subheading">طلبات الحجز والتوصيل</h2><p class="muted-text">إدخال طلبات العملاء غير ظاهر في الشاشة الرئيسية.</p></div>${can('orders.write') ? `<button class="btn primary" data-route="orderForm">${icons.plus}<span>طلب جديد</span></button>` : ''}</div>
    ${rows.length ? `<div class="order-list">${rows.map(o => `<article class="order-card"><div><strong>${escapeHtml(o.customer_name)}</strong><small>${escapeHtml(o.phone)} • ${o.order_type === 'delivery' ? 'توصيل' : 'حجز سريع'}</small></div><span class="order-state">${escapeHtml(o.status || 'new')}</span></article>`).join('')}</div>` : '<div class="empty-state">لا توجد طلبات مسجلة.</div>'}`;
}
function orderFormView() {
  return `<form class="form-card" id="orderForm"><div class="form-grid">
    <label class="field-label">اسم العميل *<input name="customer_name" required></label>
    <label class="field-label">رقم الهاتف *<input name="phone" required inputmode="tel" placeholder="+965"></label>
    <label class="field-label">نوع الطلب<select name="order_type"><option value="delivery">توصيل</option><option value="reservation">حجز سريع</option></select></label>
    <label class="field-label">العنوان / المنطقة<input name="address" placeholder="المنطقة والعنوان"></label>
    <label class="field-label full">الأصناف المطلوبة<textarea name="items" required rows="4" placeholder="اسم الصنف والكمية — صنف في كل سطر"></textarea></label>
    <label class="field-label full">ملاحظات<textarea name="notes" rows="2"></textarea></label>
  </div><div class="form-actions"><button class="btn primary" type="submit">${icons.save}<span>تسجيل الطلب</span></button><button class="btn secondary" type="button" data-action="back">إلغاء</button></div></form>`;
}
function staffView() {
  return `<div class="page-tools"><div><h2 class="subheading">حسابات الموظفين</h2><p class="muted-text">الصلاحيات تتطبق على قاعدة البيانات، وليس إخفاء الأزرار فقط.</p></div></div>
    <form class="form-card" id="staffForm"><h3>${state.editingStaff ? 'تعديل الموظف' : 'إنشاء حساب موظف'}</h3><div class="form-grid">
      <label class="field-label">اسم الموظف *<input name="display_name" required value="${escapeHtml(state.editingStaff?.display_name || '')}"></label>
      <label class="field-label">اسم المستخدم *<input name="username" required value="${escapeHtml(state.editingStaff?.username || '')}" ${state.editingStaff ? 'readonly' : ''}></label>
      <label class="field-label">البريد الإلكتروني للتواصل (اختياري)<input name="email" type="email" value="${escapeHtml(state.editingStaff?.contact_email || '')}"></label>
      <label class="field-label">الهاتف / واتساب<input name="phone" inputmode="tel" value="${escapeHtml(state.editingStaff?.phone || '')}"></label>
      ${!state.editingStaff ? '<label class="field-label">كلمة مرور أولية (10 أحرف على الأقل)<input name="password" type="password" required minlength="10" autocomplete="new-password"></label>' : ''}
      ${state.editingStaff ? `<label class="field-label">تغيير كلمة المرور (اختياري)<input name="password" type="password" minlength="10" autocomplete="new-password" placeholder="اتركها فارغة دون تغيير"></label><label class="field-label active-toggle"><span>حالة الحساب</span><select name="is_active"><option value="true" ${state.editingStaff.is_active !== false ? 'selected' : ''}>نشط</option><option value="false" ${state.editingStaff.is_active === false ? 'selected' : ''}>موقوف</option></select></label>` : ''}
      <fieldset class="permissions-box full"><legend>الصلاحيات المحددة لهذا الموظف</legend>${permissionsList.map(([key,label]) => `<label><input type="checkbox" name="permission" value="${key}" ${state.editingStaff?.permissions?.[key] ? 'checked' : ''}><span>${label}</span></label>`).join('')}</fieldset>
    </div><div class="form-actions"><button class="btn primary" type="submit">${icons.save}<span>${state.editingStaff ? 'حفظ الصلاحيات' : 'إنشاء الحساب'}</span></button>${state.editingStaff ? '<button class="btn secondary" type="button" data-action="cancel-staff-edit">إلغاء التعديل</button>' : ''}</div>
    <p class="form-help">كلمة المرور لا تُرسل داخل رابط واتساب. شارك رابط الدخول فقط، وسلّم كلمة المرور الأولية بقناة آمنة منفصلة.</p></form>
    <section class="section-block"><div class="section-title"><div><h3>الموظفون الحاليون</h3></div></div>${state.staff.length ? `<div class="staff-list">${state.staff.map(staff => `<article class="staff-card"><div class="avatar">${escapeHtml((staff.display_name || 'م')[0])}</div><div class="staff-detail"><strong>${escapeHtml(staff.display_name)}</strong><small>${escapeHtml(staff.username)} • ${staff.is_active === false ? 'موقوف' : 'نشط'}</small></div><button class="row-edit" data-action="edit-staff" data-id="${escapeHtml(staff.id)}">تعديل</button>${staff.phone ? `<a class="whatsapp-link" target="_blank" rel="noopener" href="${whatsappUrl(staff)}">واتساب</a>` : ''}</article>`).join('')}</div>` : '<div class="empty-state">لا توجد حسابات موظفين بعد.</div>'}</section>`;
}
function whatsappUrl(staff) {
  const digits = String(staff.phone || '').replace(/\D/g, '');
  const phone = digits ? (digits.startsWith('965') ? digits : `965${digits}`) : '';
  const text = `مرحباً ${staff.display_name}، تم إعداد حسابك في ${state.settings.name}. رابط الدخول: ${location.origin}${location.pathname} — اسم المستخدم: ${staff.username}. ستصلك كلمة المرور بشكل منفصل.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
function settingsView() {
  return `<form class="form-card" id="settingsForm"><div class="section-title"><div><h3>هوية التطبيق</h3><p>تظهر الهوية في القائمة وشاشة الدخول</p></div></div>
    <div class="form-grid">
      <label class="field-label">اسم التطبيق بالعربية<input name="name" required value="${escapeHtml(state.settings.name)}"></label>
      <label class="field-label">الاسم الإنجليزي<input name="englishName" value="${escapeHtml(state.settings.englishName)}"></label>
      <label class="field-label full">الوصف المختصر<input name="description" value="${escapeHtml(state.settings.description)}"></label>
      <label class="field-label">اللون الأساسي<input name="primaryColor" type="color" value="${escapeHtml(state.settings.primaryColor)}"></label>
      <label class="field-label">الأقسام (قسم في كل سطر)<textarea name="categories" rows="5">${escapeHtml(state.settings.categories.join('\n'))}</textarea></label>
    </div><div class="form-actions"><button class="btn primary" type="submit">${icons.save}<span>حفظ كل الإعدادات</span></button></div>
    <div class="info-banner">${icons.alert}<span>تغييرات الهوية وقائمة الأقسام تُزامن بين أعضاء الصيدلية عبر قاعدة البيانات.</span></div>
  </form>`;
}

function currentView() {
  if (state.route === 'home') return homeView();
  if (['products', 'medications', 'skincare', 'other'].includes(state.route)) return productsView();
  if (state.route === 'productForm') return productFormView();
  if (['upload', 'upload-moh', 'upload-inventory'].includes(state.route)) return uploadView();
  if (state.route === 'prescription') return prescriptionView();
  if (state.route === 'orders') return ordersView();
  if (state.route === 'orderForm') return orderFormView();
  if (state.route === 'staff') return staffView();
  if (state.route === 'settings') return settingsView();
  return homeView();
}

function render() {
  if (!state.session && !state.demo) {
    app.innerHTML = loginView();
    bindEvents();
    return;
  }
  app.innerHTML = appShell(currentView());
  document.documentElement.style.setProperty('--brand', safeColor(state.settings.primaryColor));
  document.title = `${state.settings.name} | إدارة الصيدلية`;
  bindEvents();
}
function bindEvents() {
  document.querySelectorAll('[data-route]').forEach(node => node.addEventListener('click', () => {
    if (node.dataset.route === 'productForm') state.editingProduct = null;
    if (node.dataset.route === 'staff') state.editingStaff = null;
    go(node.dataset.route);
  }));
  document.querySelectorAll('[data-action]').forEach(node => node.addEventListener('click', handleAction));
  document.querySelector('#loginForm')?.addEventListener('submit', signIn);
  document.querySelector('#productForm')?.addEventListener('submit', saveProduct);
  document.querySelector('#staffForm')?.addEventListener('submit', saveStaff);
  document.querySelector('#settingsForm')?.addEventListener('submit', saveSettings);
  document.querySelector('#orderForm')?.addEventListener('submit', saveOrder);
  document.querySelector('#importFile')?.addEventListener('change', onImportFile);
  document.querySelector('#rxFile')?.addEventListener('change', event => {
    state.prescriptionFile = event.target.files?.[0] || null;
    render();
  });
  document.querySelector('#productSearch')?.addEventListener('input', filterProducts);
  document.querySelector('#categoryFilter')?.addEventListener('change', filterProducts);
  document.querySelector('#homeSearch')?.addEventListener('input', event => {
    const query = event.target.value.trim();
    const rows = state.products.filter(p => !query || `${p.name} ${p.active_ingredient || ''} ${p.barcode || ''}`.toLowerCase().includes(query.toLowerCase()));
    const section = document.querySelector('.section-block:last-child');
    if (section) section.innerHTML = `<div class="section-title"><div><h3>الأصناف المطابقة</h3><p>${rows.length} نتيجة</p></div></div>${productTable(rows.slice(0, 6), false)}`;
  });
  const dropzone = document.querySelector('#dropzone');
  if (dropzone) {
    dropzone.addEventListener('dragover', event => { event.preventDefault(); dropzone.classList.add('dragging'); });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragging'));
    dropzone.addEventListener('drop', event => {
      event.preventDefault();
      dropzone.classList.remove('dragging');
      const file = event.dataTransfer?.files?.[0];
      if (file) parseImportFile(file);
    });
  }
}
function go(route, push = true) {
  const routes = ['home', 'products', 'medications', 'skincare', 'other', 'productForm', 'prescription', 'orders', 'orderForm', 'upload', 'upload-moh', 'upload-inventory', 'staff', 'settings'];
  if (!routes.includes(route)) route = 'home';
  const required = { products: 'products.read', medications: 'products.read', skincare: 'products.read', other: 'products.read', productForm: 'products.write', 'upload': 'imports.write', 'upload-moh': 'imports.write', 'upload-inventory': 'imports.write', staff: 'admin', settings: 'admin', orders: 'orders.write', orderForm: 'orders.write', prescription: 'prescriptions.read' }[route];
  if ((required === 'admin' && !isAdmin()) || (required && required !== 'admin' && !can(required))) {
    flash('ليست لديك صلاحية الوصول إلى هذه الصفحة.', 'error');
    return;
  }
  if (push && route !== state.route) {
    state.history.push(state.route);
    history.pushState({ route }, '', `#${route}`);
  }
  state.route = route;
  state.drawer = false;
  render();
}
function handleAction(event) {
  const button = event.currentTarget;
  const action = button.dataset.action;
  if (action === 'open-drawer') { state.drawer = true; render(); }
  if (action === 'close-drawer') { state.drawer = false; render(); }
  if (action === 'back') {
    if (state.history.length > 1) {
      state.route = state.history.pop();
      history.replaceState({ route: state.route }, '', `#${state.route}`);
      render();
    } else go('home', false);
  }
  if (action === 'logout') signOut();
  if (action === 'demo') enterDemo();
  if (action === 'edit-product') {
    state.editingProduct = state.products.find(p => p.id === button.dataset.id) || null;
    if (state.editingProduct) go('productForm');
  }
  if (action === 'edit-staff') {
    state.editingStaff = state.staff.find(p => p.id === button.dataset.id) || null;
    render();
  }
  if (action === 'cancel-staff-edit') { state.editingStaff = null; render(); }
  if (action === 'upload-tab') { state.importWorker?.terminate(); state.importWorker = null; state.uploadTab = button.dataset.tab; state.importDraft = null; go(button.dataset.tab === 'moh' ? 'upload-moh' : 'upload-inventory', false); }
  if (action === 'clear-import') { state.importWorker?.terminate(); state.importWorker = null; state.importDraft = null; render(); }
  if (action === 'run-import') runImport();
  if (action === 'analyze-prescription') analyzePrescription();
  if (action === 'fetch-product-image') fetchProductImage();
  if (action === 'filter-category') {
    go('products');
    const filter = document.querySelector('#categoryFilter');
    if (filter) { filter.value = button.dataset.category; filterProducts(); }
  }
}

async function signIn(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const identity = String(form.get('identity')).trim();
  const email = identity.includes('@') ? identity : `${identity.toLowerCase()}@no-email.internal`;
  const { data, error } = await supabase.auth.signInWithPassword({ email, password: String(form.get('password')) });
  if (error) {
    app.innerHTML = loginView('تعذر تسجيل الدخول. تحقق من الاسم وكلمة المرور أو تواصل مع مالك الصيدلية.');
    bindEvents();
    return;
  }
  state.session = data.session;
  try {
    await loadProfile();
  } catch (loadError) {
    await supabase.auth.signOut();
    app.innerHTML = loginView('تم التحقق من الحساب، لكن تعذر تحميل بيانات الصيدلية. تحقق من إعداد الجداول والسياسات.');
    bindEvents();
    console.error(loadError);
  }
}
async function loadProfile() {
  const { data: profile, error } = await supabase.from('profiles').select('*').eq('id', state.session.user.id).single();
  if (error || !profile || !profile.is_active) {
    await supabase.auth.signOut();
    state.session = null;
    app.innerHTML = loginView('لم يُعثر على ملف موظف نشط. اطلب من المسؤول إكمال إعداد حسابك.');
    bindEvents();
    return;
  }
  state.profile = profile;
  await loadCloudData();
  go('home', false);
  subscribeRealtime();
}
async function loadCloudData() {
  const [products, pharmacy, staff, orders] = await Promise.all([
    fetchProducts(),
    supabase.from('pharmacies').select('*').eq('id', state.profile.pharmacy_id).single(),
    isAdmin() ? supabase.from('profiles').select('id,username,display_name,phone,contact_email,role,permissions,is_active').eq('pharmacy_id', state.profile.pharmacy_id).eq('role', 'staff').order('display_name') : Promise.resolve({ data: [], error: null }),
    can('orders.write') ? supabase.from('customer_orders').select('*').eq('pharmacy_id', state.profile.pharmacy_id).order('created_at', { ascending: false }).limit(100) : Promise.resolve({ data: [], error: null })
  ]);
  if (pharmacy.error) throw pharmacy.error;
  state.products = products;
  state.pharmacy = pharmacy.data;
  state.staff = staff.data || [];
  state.orders = orders.data || [];
  state.settings = { ...defaultSettings, ...(pharmacy.data.settings || {}), name: pharmacy.data.name || defaultSettings.name };
}
async function fetchProducts() {
  const pageSize = 1000;
  const products = [];
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await supabase.from('products')
      .select('*')
      .eq('pharmacy_id', state.profile.pharmacy_id)
      .order('name')
      .range(from, from + pageSize - 1);
    if (error) throw error;
    products.push(...(data || []));
    if (!data || data.length < pageSize) return products;
  }
}
function subscribeRealtime() {
  if (!state.profile) return;
  supabase.removeAllChannels();
  supabase.channel(`pharmacy-${state.profile.pharmacy_id}`)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'products', filter: `pharmacy_id=eq.${state.profile.pharmacy_id}` }, scheduleProductRefresh)
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'pharmacies', filter: `id=eq.${state.profile.pharmacy_id}` }, refreshPharmacy)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'customer_orders', filter: `pharmacy_id=eq.${state.profile.pharmacy_id}` }, scheduleOrdersRefresh)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles', filter: `pharmacy_id=eq.${state.profile.pharmacy_id}` }, async event => {
      if (event.new?.id === state.profile.id) {
        if (event.new.is_active === false) {
          flash('تم إيقاف هذا الحساب من قبل المسؤول.', 'error');
          await signOut();
          return;
        }
        state.profile = event.new;
      }
      if (isAdmin()) {
        const { data } = await supabase.from('profiles').select('id,username,display_name,phone,contact_email,role,permissions,is_active').eq('pharmacy_id', state.profile.pharmacy_id).eq('role', 'staff').order('display_name');
        state.staff = data || [];
      }
      render();
    })
    .subscribe();
}
function scheduleProductRefresh() {
  window.clearTimeout(productRefreshTimer);
  productRefreshTimer = window.setTimeout(refreshProducts, 450);
}
function scheduleOrdersRefresh() {
  window.clearTimeout(ordersRefreshTimer);
  ordersRefreshTimer = window.setTimeout(refreshOrders, 350);
}
async function refreshProducts() {
  try {
    state.products = await fetchProducts();
  } catch (error) {
    return flash('تعذّر تحديث الأصناف مباشرة: ' + error.message, 'error');
  }
  if (state.demo) saveDemo();
  render();
}
async function refreshPharmacy() {
  const { data, error } = await supabase.from('pharmacies').select('*').eq('id', state.profile.pharmacy_id).single();
  if (error) return flash('تعذّر تحديث إعدادات الصيدلية.', 'error');
  state.pharmacy = data;
  state.settings = { ...defaultSettings, ...(data.settings || {}), name: data.name || defaultSettings.name };
  render();
}
async function refreshOrders() {
  const { data, error } = await supabase.from('customer_orders').select('*').eq('pharmacy_id', state.profile.pharmacy_id).order('created_at', { ascending: false }).limit(100);
  if (!error) { state.orders = data || []; render(); }
}
async function signOut() {
  if (!state.demo) {
    const { error } = await supabase.auth.signOut();
    if (error) return flash('تعذّر تسجيل الخروج: ' + error.message, 'error');
  }
  state.session = null;
  state.profile = null;
  state.demo = false;
  state.route = 'home';
  render();
}
function enterDemo() {
  state.demo = true;
  state.session = { user: { id: 'demo-owner' } };
  state.profile = { id: 'demo-owner', username: 'owner', display_name: 'مالك الصيدلية', role: 'admin', permissions: {} };
  state.products = JSON.parse(localStorage.getItem('pharmacy-demo-products') || 'null') || demoProducts;
  state.settings = { ...defaultSettings, ...(JSON.parse(localStorage.getItem('pharmacy-demo-settings') || 'null') || {}) };
  state.staff = JSON.parse(localStorage.getItem('pharmacy-demo-staff') || 'null') || [];
  state.orders = JSON.parse(localStorage.getItem('pharmacy-demo-orders') || 'null') || [];
  state.route = 'home';
  render();
}

function filterProducts() {
  const query = document.querySelector('#productSearch')?.value.trim().toLowerCase() || '';
  const category = document.querySelector('#categoryFilter')?.value || '';
  let base = state.products;
  if (state.route === 'medications') base = base.filter(p => p.category === 'أدوية');
  if (state.route === 'skincare') base = base.filter(p => p.category === 'سكن كير' || p.category === 'تجميل');
  if (state.route === 'other') base = base.filter(p => p.category !== 'أدوية' && p.category !== 'سكن كير' && p.category !== 'تجميل');
  const filtered = base.filter(p =>
    (!category || p.category === category) &&
    (!query || `${p.name} ${p.active_ingredient || ''} ${p.barcode || ''}`.toLowerCase().includes(query))
  );
  const table = document.querySelector('#productsTable');
  if (table) {
    table.innerHTML = productTable(filtered);
    table.querySelectorAll('[data-action="edit-product"]').forEach(button => button.addEventListener('click', handleAction));
  }
}
function nullableBoolean(value) {
  if (value === 'true') return true;
  if (value === 'false') return false;
  return null;
}
async function analyzePrescription() {
  if (!state.prescriptionFile) return flash('اختر صورة الوصفة أولاً.', 'error');
  if (!state.prescriptionFile.type.startsWith('image/')) return flash('يدعم القارئ صور JPG وPNG وWebP فقط.', 'error');
  if (state.prescriptionFile.size > 8 * 1024 * 1024) return flash('حجم صورة الوصفة يجب ألا يتجاوز 8 ميغابايت.', 'error');
  if (state.demo) return flash('يتطلب قارئ الوصفات تسجيل دخول سحابي ومفتاح رؤية مُعدّ في الخادم.', 'error');
  state.prescriptionLoading = true;
  state.prescriptionResult = null;
  render();
  try {
    const bytes = new Uint8Array(await state.prescriptionFile.arrayBuffer());
    let binary = '';
    for (let i = 0; i < bytes.length; i += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    }
    const { data, error } = await supabase.functions.invoke('product-assistant', {
      body: {
        action: 'vision',
        mimeType: state.prescriptionFile.type,
        imageBase64: btoa(binary)
      }
    });
    if (error) throw error;
    const medicines = Array.isArray(data?.medicines) ? data.medicines : [];
    state.prescriptionResult = medicines.map(item => {
      const name = String(item.name || '').trim();
      const ingredient = String(item.active_ingredient || '').trim();
      const exact = state.products.find(p =>
        (name && p.name.toLowerCase().includes(name.toLowerCase())) ||
        (ingredient && p.active_ingredient && p.active_ingredient.toLowerCase().includes(ingredient.toLowerCase()))
      );
      if (exact) return { name, status: exact.quantity > 0 ? 'متوفر في المخزون' : 'غير متوفر في المخزون', match: exact };
      const alternative = ingredient
        ? state.products.find(p => p.quantity > 0 && p.active_ingredient && p.active_ingredient.toLowerCase().includes(ingredient.toLowerCase()))
        : null;
      return { name, status: alternative ? 'غير متوفر بالاسم — يوجد بديل بالمادة الفعالة' : 'غير متوفر ولا يوجد بديل مسجّل', match: alternative };
    });
  } catch (error) {
    flash('تعذرت قراءة الوصفة: ' + (error.message || 'تحقق من إعدادات خدمة الرؤية'), 'error');
  } finally {
    state.prescriptionLoading = false;
    render();
  }
}
async function fetchProductImage() {
  const form = document.querySelector('#productForm');
  if (!form) return;
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const barcode = String(data.get('barcode') || '').trim();
  if (!name && !barcode) return flash('أدخل اسم الصنف أو الباركود أولاً.', 'error');
  if (state.demo) return flash('جلب الصور الحقيقية متاح بعد الربط السحابي.', 'error');
  const button = document.querySelector('[data-action="fetch-product-image"]');
  if (button) button.disabled = true;
  try {
    const { data: result, error } = await supabase.functions.invoke('product-assistant', {
      body: { action: 'images', name, barcode }
    });
    if (error) throw error;
    const imageUrl = safeHttpUrl(result?.image_url);
    if (!imageUrl) throw new Error(result?.message || 'لم نجد صورة تجارية موثوقة لهذا الصنف');
    document.querySelector('#productImageUrl').value = imageUrl;
    flash('تم اختيار صورة تجارية موثوقة. احفظ الصنف لتثبيتها.');
  } catch (error) {
    flash('تعذّر جلب الصورة: ' + (error.message || 'خطأ غير معروف'), 'error');
  } finally {
    if (button) button.disabled = false;
  }
}
async function uploadProductImage(file) {
  if (!file) return '';
  if (!file.type.startsWith('image/') || file.size > 8 * 1024 * 1024) throw new Error('الصورة يجب أن تكون JPG أو PNG أو WebP وحجمها أقل من 8 ميغابايت.');
  if (state.demo) return '';
  const path = `${state.profile.pharmacy_id}/${crypto.randomUUID()}-${file.name.replace(/[^\w.-]/g, '_')}`;
  const { error } = await supabase.storage.from('product-images').upload(path, file, { upsert: false, contentType: file.type });
  if (error) throw error;
  return supabase.storage.from('product-images').getPublicUrl(path).data.publicUrl;
}
async function saveProduct(event) {
  event.preventDefault();
  if (!can('products.write')) return flash('ليست لديك صلاحية تعديل الأصناف.', 'error');
  const form = new FormData(event.currentTarget);
  const name = String(form.get('name') || '').trim();
  if (!name) return flash('اسم الصنف مطلوب.', 'error');
  const imageFile = form.get('image_file');
  try {
    let imageUrl = String(form.get('image_url') || '').trim();
    if (imageFile instanceof File && imageFile.size) imageUrl = await uploadProductImage(imageFile);
    const product = {
      ...(state.editingProduct?.id ? { id: state.editingProduct.id } : {}),
      ...(state.demo ? {} : { pharmacy_id: state.profile.pharmacy_id }),
      name,
      active_ingredient: String(form.get('active_ingredient') || '').trim() || null,
      barcode: String(form.get('barcode') || '').trim() || null,
      category: String(form.get('category') || 'غير مصنف'),
      price: form.get('price') === '' ? null : Number(form.get('price')),
      quantity: Math.max(0, Math.trunc(Number(form.get('quantity') || 0))),
      requires_prescription: nullableBoolean(String(form.get('requires_prescription'))),
      refrigerated: nullableBoolean(String(form.get('refrigerated'))),
      expiry_date: String(form.get('expiry_date') || '') || null,
      image_url: safeHttpUrl(imageUrl) || null,
      updated_at: new Date().toISOString()
    };
    if (state.demo) {
      const index = state.products.findIndex(p => p.id === product.id);
      if (index >= 0) state.products[index] = { ...state.products[index], ...product };
      else state.products.unshift({ ...product, id: crypto.randomUUID() });
      saveDemo();
    } else {
      const { error } = await supabase.from('products').upsert(product, { onConflict: 'pharmacy_id,name' });
      if (error) throw error;
      await refreshProducts();
    }
    state.editingProduct = null;
    flash('تم حفظ بيانات الصنف.');
    go('products', false);
  } catch (error) {
    flash('تعذّر حفظ الصنف: ' + (error.message || 'خطأ غير معروف'), 'error');
  }
}

async function onImportFile(event) {
  const file = event.target.files?.[0];
  if (file) await parseImportFile(file);
}
async function parseImportFile(file) {
  const extension = file.name.split('.').pop().toLowerCase();
  if (!['csv', 'xlsx', 'xls'].includes(extension)) return flash('الصيغ المدعومة هي CSV وXLSX وXLS فقط.', 'error');
  if (file.size > 50 * 1024 * 1024) return flash('الحد الآمن للملف الواحد 50 ميغابايت. قسّم الملف إلى ملفات أصغر.', 'error');
  try {
    state.importWorker?.terminate();
    const worker = new Worker(new URL('./xlsx.worker.js', import.meta.url), { type: 'module' });
    state.importWorker = worker;
    const buffer = await file.arrayBuffer();
    const preview = await new Promise((resolve, reject) => {
      worker.onmessage = event => {
        if (event.data.type === 'preview') resolve(event.data);
        if (event.data.type === 'error') reject(new Error(event.data.message));
      };
      worker.onerror = () => reject(new Error('تعذّر تشغيل عامل قراءة الملف.'));
      worker.postMessage({ type: 'load', buffer, extension }, [buffer]);
    });
    state.importDraft = {
      fileName: file.name,
      headers: preview.headers,
      rowCount: preview.rowCount,
      sample: preview.sample,
      mappings: {},
      source: state.uploadTab
    };
    render();
  } catch (error) {
    state.importWorker?.terminate();
    state.importWorker = null;
    flash('تعذّرت قراءة الملف: ' + error.message, 'error');
  }
}
async function runImport() {
  const draft = state.importDraft;
  const worker = state.importWorker;
  if (!draft || !worker) return;
  const mappings = {};
  document.querySelectorAll('[data-map]').forEach(select => { mappings[select.dataset.map] = select.value; });
  if (!mappings.name) return flash('عيّن عمود اسم الصنف قبل الاستيراد.', 'error');
  if (!can('imports.write')) return flash('ليست لديك صلاحية استيراد الملفات.', 'error');
  draft.mappings = mappings;
  const progress = document.querySelector('#importProgress');
  if (progress) progress.hidden = false;
  let batchId = null;
  let processed = 0;
  try {
    if (!state.demo) {
      const { data: batch, error } = await supabase.from('import_batches').insert({
        pharmacy_id: state.profile.pharmacy_id,
        created_by: state.session.user.id,
        source: draft.source,
        file_name: draft.fileName,
        row_count: draft.rowCount,
        status: 'processing'
      }).select('id').single();
      if (error) throw error;
      batchId = batch.id;
    }
    const result = await new Promise((resolve, reject) => {
      worker.onmessage = async event => {
        const message = event.data;
        if (message.type === 'chunk') {
          try {
            const chunk = message.chunk.map(product => {
              const existing = state.products.find(p => p.name.trim().toLowerCase() === product.name.trim().toLowerCase());
              return {
                ...(existing?.id ? { id: existing.id } : {}),
                ...(state.demo ? {} : { pharmacy_id: state.profile.pharmacy_id }),
                ...product,
                updated_at: new Date().toISOString()
              };
            });
            if (state.demo) {
              for (const item of chunk) {
                const index = state.products.findIndex(p => p.name.trim().toLowerCase() === item.name.trim().toLowerCase());
                if (index >= 0) state.products[index] = { ...state.products[index], ...item };
                else state.products.push({ ...item, id: crypto.randomUUID(), quantity: item.quantity || 0 });
              }
              saveDemo();
            } else {
              const { error } = await supabase.from('products').upsert(chunk, { onConflict: 'pharmacy_id,name' });
              if (error) throw error;
            }
            processed += chunk.length;
            if (progress) {
              const percent = Math.min(100, Math.round((message.processed / draft.rowCount) * 100));
              progress.querySelector('.progress-track i').style.width = `${percent}%`;
              progress.querySelector('span').textContent = `تمت معالجة ${message.processed.toLocaleString('ar-KW')} من ${draft.rowCount.toLocaleString('ar-KW')}`;
            }
            worker.postMessage({ type: 'ack' });
          } catch (error) {
            reject(error);
          }
        } else if (message.type === 'complete') resolve(message);
        else if (message.type === 'error') reject(new Error(message.message));
      };
      worker.onerror = () => reject(new Error('توقفت معالجة الملف داخل المتصفح.'));
      worker.postMessage({ type: 'import', mappings, source: draft.source });
    });
    if (!result.importedCount) throw new Error('لم نعثر على صفوف صالحة بأسماء أصناف.');
    if (!state.demo) {
      const { error } = await supabase.from('import_batches').update({
        imported_count: result.importedCount,
        failed_count: result.skippedCount,
        status: 'completed'
      }).eq('id', batchId);
      if (error) throw error;
      await refreshProducts();
    }
    worker.terminate();
    state.importWorker = null;
    state.importDraft = null;
    go('products', false);
    flash(`اكتمل الاستيراد: ${result.importedCount.toLocaleString('ar-KW')} صنف، وتم تجاوز ${result.skippedCount.toLocaleString('ar-KW')} صف غير صالح.`);
  } catch (error) {
    if (batchId) {
      await supabase.from('import_batches').update({ status: 'failed', imported_count: processed }).eq('id', batchId);
    }
    worker.terminate();
    state.importWorker = null;
    state.importDraft = null;
    render();
    flash(`توقف الاستيراد بعد حفظ ${processed.toLocaleString('ar-KW')} صف. تحقق من سجل الدفعات قبل إعادة الملف: ${error.message || ''}`, 'error');
  }
}

function readPermissions(form) {
  const result = {};
  permissionsList.forEach(([key]) => {
    result[key] = [...form.querySelectorAll('input[name="permission"]')].some(input => input.value === key && input.checked);
  });
  return result;
}
async function saveStaff(event) {
  event.preventDefault();
  if (!isAdmin()) return flash('إدارة الموظفين متاحة للمسؤول فقط.', 'error');
  const formElement = event.currentTarget;
  const form = new FormData(formElement);
  const staff = {
    display_name: String(form.get('display_name') || '').trim(),
    username: String(form.get('username') || '').trim().toLowerCase(),
    email: String(form.get('email') || '').trim(),
    phone: String(form.get('phone') || '').trim(),
    permissions: readPermissions(formElement),
    ...(state.editingStaff ? { is_active: form.get('is_active') !== 'false' } : {})
  };
  if (!state.editingStaff && !/^[a-z0-9._-]{3,32}$/.test(staff.username)) {
    return flash('اسم المستخدم يجب أن يتكون من 3 إلى 32 حرفاً إنجليزياً أو رقماً أو . _ -', 'error');
  }
  if (!state.editingStaff && String(form.get('password') || '').length < 10) {
    return flash('كلمة المرور الأولية يجب أن تتكون من 10 أحرف على الأقل.', 'error');
  }
  try {
    if (state.demo) {
      if (state.editingStaff) {
        state.staff = state.staff.map(member => member.id === state.editingStaff.id ? { ...member, ...staff } : member);
      } else {
        state.staff.unshift({ ...staff, id: crypto.randomUUID(), is_active: true });
      }
      saveDemo();
    } else {
      const payload = state.editingStaff
        ? { action: 'update', id: state.editingStaff.id, ...staff, password: String(form.get('password') || ''), is_active: form.get('is_active') !== 'false' }
        : { action: 'create', ...staff, password: String(form.get('password') || '') };
      const { data, error } = await supabase.functions.invoke('staff-admin', { body: payload });
      if (error) throw new Error(error.message);
      if (data?.error) throw new Error(data.error);
      const { data: members, error: membersError } = await supabase.from('profiles').select('id,username,display_name,phone,contact_email,role,permissions,is_active').eq('pharmacy_id', state.profile.pharmacy_id).eq('role', 'staff').order('display_name');
      if (membersError) throw membersError;
      state.staff = members || [];
    }
    state.editingStaff = null;
    render();
    flash('تم حفظ حساب الموظف وصلاحياته.');
  } catch (error) {
    flash('تعذّر حفظ حساب الموظف: ' + (error.message || 'تحقق من نشر الدالة السحابية.'), 'error');
  }
}
async function saveSettings(event) {
  event.preventDefault();
  if (!isAdmin()) return flash('تعديل هوية التطبيق متاح للمسؤول فقط.', 'error');
  const form = new FormData(event.currentTarget);
  const categories = String(form.get('categories') || '').split('\n').map(s => s.trim()).filter(Boolean);
  const settings = {
    ...state.settings,
    name: String(form.get('name') || '').trim(),
    englishName: String(form.get('englishName') || '').trim(),
    description: String(form.get('description') || '').trim(),
    primaryColor: safeColor(form.get('primaryColor')),
    categories: [...new Set(categories.length ? categories : categoriesDefault)]
  };
  try {
    if (state.demo) {
      state.settings = settings;
      saveDemo();
    } else {
      const { error } = await supabase.from('pharmacies').update({ name: settings.name, settings: { ...settings, name: undefined } }).eq('id', state.profile.pharmacy_id);
      if (error) throw error;
      state.settings = settings;
    }
    render();
    flash('تم حفظ الإعدادات ومزامنتها.');
  } catch (error) {
    flash('تعذّر حفظ الإعدادات: ' + error.message, 'error');
  }
}
async function saveOrder(event) {
  event.preventDefault();
  if (!can('orders.write')) return flash('ليس لديك إذن تسجيل الطلبات.', 'error');
  const form = new FormData(event.currentTarget);
  const order = {
    customer_name: String(form.get('customer_name') || '').trim(),
    phone: String(form.get('phone') || '').trim(),
    order_type: String(form.get('order_type')),
    address: String(form.get('address') || '').trim(),
    items: String(form.get('items') || '').split('\n').map(item => item.trim()).filter(Boolean),
    notes: String(form.get('notes') || '').trim()
  };
  try {
    if (state.demo) {
      state.orders.unshift({ ...order, id: crypto.randomUUID(), status: 'new' });
      saveDemo();
    } else {
      const { error } = await supabase.from('customer_orders').insert({ ...order, pharmacy_id: state.profile.pharmacy_id, created_by: state.session.user.id });
      if (error) throw error;
      await refreshOrders();
    }
    flash('تم تسجيل الطلب.');
    go('orders', false);
  } catch (error) {
    flash('تعذّر تسجيل الطلب: ' + error.message, 'error');
  }
}

supabase.auth.onAuthStateChange((event) => {
  if (event === 'SIGNED_OUT') {
    state.session = null;
    state.profile = null;
    state.pharmacy = null;
    state.demo = false;
    render();
  }
});
window.addEventListener('popstate', () => {
  state.route = location.hash.slice(1).split('?')[0] || 'home';
  state.history.pop();
  render();
});
window.addEventListener('unhandledrejection', event => {
  flash('حدث خطأ غير متوقع. أعد المحاولة أو تواصل مع المسؤول.', 'error');
  console.error(event.reason);
});

async function initialize() {
  const { data, error } = await supabase.auth.getSession();
  if (error) console.error('Session check failed:', error.message);
  state.session = data?.session || null;
  if (state.session) {
    try {
      await loadProfile();
    } catch (loadError) {
      console.error(loadError);
      flash('تعذّر تحميل بيانات الصيدلية. تحقق من إعداد قاعدة البيانات.', 'error');
      render();
    }
  } else {
    render();
  }
}
initialize();
