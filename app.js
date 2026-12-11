const icons = {
  logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="9"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.5 5 16 7h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3l1.5-2h5Z"/><circle cx="12" cy="13" r="3"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 16V4m0 0L7 9m5-5 5 5"/><path d="M5 20h14"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 8l-9-5-9 5 9 5 9-5Z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/></svg>',
  clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 10h6M9 14h6"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-2.6V20a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L7.6 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 6.4 14h-.2v-2.6h.2A1.7 1.7 0 0 0 8 10.4a1.7 1.7 0 0 0-.3-1.9L7.6 8l1.8-1.8.1.1A1.7 1.7 0 0 0 11.4 6a1.7 1.7 0 0 0 1-1.6v-.2H15v.2A1.7 1.7 0 0 0 16 6a1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 8l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2V14h-.2A1.7 1.7 0 0 0 19.4 15Z"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>',
  logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 17l5-5-5-5M15 12H3"/><path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
};

let role = 'admin';
let route = 'search';

function loginPage() {
  document.body.innerHTML = `
    <div class="login-shell">
      <section class="login-hero">
        <div class="brand-light"><div class="brand-mark">${icons.logo}</div><span>صيدلية النور</span></div>
        <div class="hero-copy">
          <h1>نظام إدارة الصيدلية بذكاء وسهولة</h1>
          <p>إدارة المخزون والوصفات وطلبات العملاء<br>بواجهة موحّدة وآمنة ومنظمة.</p>
        </div>
        <div class="hero-dots"><i></i><i></i><i></i></div>
      </section>
      <main class="login-panel">
        <form class="login-card" id="loginForm">
          <h2>مرحباً بك</h2>
          <p class="subtitle">سجّل الدخول للوصول إلى نظام الصيدلية</p>
          <div class="role-tabs">
            <button type="button" class="role-tab ${role==='admin'?'active':''}" data-role="admin">مسؤولة</button>
            <button type="button" class="role-tab ${role==='staff'?'active':''}" data-role="staff">موظف</button>
          </div>
          <div class="field"><label>اسم المستخدم أو البريد الإلكتروني</label><div class="input-wrap"><span class="icon">${icons.user}</span><input value="${role==='admin'?'noura.alrashid':'ahmad.hassan'}" placeholder="أدخل اسم المستخدم"></div></div>
          <div class="field"><label>كلمة المرور</label><div class="input-wrap"><span class="icon">${icons.lock}</span><input type="password" autocomplete="current-password" value="pharmacy123" placeholder="أدخل كلمة المرور"></div></div>
          <div class="login-options"><label><input type="checkbox" checked> تذكرني</label><a href="#">نسيت كلمة المرور؟</a></div>
          <button class="primary-btn" type="submit">تسجيل الدخول</button>
        </form>
      </main>
    </div>`;
  document.querySelectorAll('.role-tab').forEach(btn => btn.onclick = () => { role=btn.dataset.role; loginPage(); });
  document.querySelector('#loginForm').onsubmit = e => { e.preventDefault(); localStorage.setItem('role',role); appPage(); };
}

const productRows = [
  ['أموكسيسيلين 500 مجم','Amoxicillin 500mg','💊','2.850','متوفر','دواء بوصفة','rx'],
  ['باراسيتامول 500 مجم','Paracetamol 500mg','💊','1.200','متوفر','صرف حر OTC','otc'],
  ['إنسولين جلارجين','Insulin Glargine','🧴','8.750','متوفر منخفض','دواء ثلاجة','cold'],
  ['فيتامين سي 1000 مجم','Vitamin C 1000mg','🟠','3.150','متوفر','صرف حر OTC','otc']
];

function searchView() {
  return `<div class="search-hero">
    <h2>البحث السريع عن الأصناف</h2><p>ابحث بالاسم التجاري أو المادة الفعالة أو الباركود</p>
    <div class="search-row"><div class="search-input">${icons.search}<input id="quickSearch" placeholder="مثال: باراسيتامول، أموكسيسيلين، 628100..."></div><button class="scan-btn" onclick="navigate('prescription')">${icons.camera} مسح</button></div>
  </div>
  <div class="stats-row">
    <div class="stat-card"><div class="stat-icon green">${icons.box}</div><div><strong>8,426</strong><span>إجمالي الأصناف</span></div></div>
    <div class="stat-card"><div class="stat-icon blue">${icons.clipboard}</div><div><strong>12</strong><span>وصفات اليوم</span></div></div>
    <div class="stat-card"><div class="stat-icon amber">${icons.box}</div><div><strong>186</strong><span>أصناف منخفضة المخزون</span></div></div>
  </div>
  <div class="section-card"><div class="section-head"><h3>نتائج الأصناف</h3><button class="filter">الكل⌄</button></div>
  <table class="product-table"><thead><tr><th>الصنف</th><th>المادة الفعالة / الباركود</th><th>السعر</th><th>التوفر</th><th>تصنيف الدواء</th><th></th></tr></thead><tbody>
  ${productRows.map(r=>`<tr><td><div class="product-info"><div class="product-img">${r[2]}</div><div class="product-name"><strong>${r[0]}</strong><span>كود: 6281 00${Math.floor(Math.random()*9000+1000)}</span></div></div></td><td>${r[1]}</td><td class="price">${r[3]} د.ك</td><td><span class="stock ${r[4].includes('منخفض')?'low':''}"><i></i>${r[4]}</span></td><td><span class="tag ${r[6]}">${r[5]}</span></td><td><button class="table-action">⋮</button></td></tr>`).join('')}
  </tbody></table></div>`;
}

function prescriptionView() {
  return `<div class="camera-layout">
    <div class="camera-card">
      <div class="camera-placeholder"><div class="cam-icon">${icons.camera}</div><strong>كاميرا الوصفة الطبية</strong><p>ضع الوصفة داخل الإطار واضغط للمعالجة</p></div>
      <div class="camera-actions"><button class="cam-btn">رفع صورة</button><button class="cam-btn primary" onclick="processPrescription()">قراءة الوصفة</button></div>
    </div>
    <div class="rx-results"><h3>نتائج المطابقة</h3>
      <div class="rx-result"><div class="rx-result-head"><div><h4>أموكسيسيلين 500 مجم</h4><small>المادة الفعالة: Amoxicillin</small></div><span class="rx-status">متوفر</span></div></div>
      <div class="rx-result"><div class="rx-result-head"><div><h4>أوجمنتين 625 مجم</h4><small>المادة: Amoxicillin / Clavulanate</small></div><span class="rx-status" style="color:#a16a19;background:#fff8e8">غير متوفر</span></div><div class="alternative"><strong>البديل المتوفر:</strong><br>أموكسيسيلين 500 مجم × 3 مرات يومياً — حسب اعتماد الصيدلي.</div></div>
    </div>
  </div><div class="safety-banner">تنبيه: يُمنع منعاً باتاً صرف أي وصفة طبية إلا بعد مراجعة واعتماد الصيدلي المناوب</div>`;
}

function uploadView() {
  return `<div class="upload-tabs"><button class="upload-tab active" data-tab="moh">تسعيرة وتصنيف وزارة الصحة</button><button class="upload-tab" data-tab="stock">مخزون وأصناف الصيدلية</button></div>
  <div class="upload-grid"><div class="dropzone"><div class="drop-icon">${icons.upload}</div><h3>اسحب الملف هنا أو اختره من الجهاز</h3><p>XLSX, XLS, CSV — حتى آلاف الأصناف</p><input id="excelFile" type="file" accept=".xlsx,.xls,.csv" hidden><button class="choose" onclick="document.querySelector('#excelFile').click()">اختيار ملف</button></div>
  <div class="upload-info"><h3>مطابقة الأعمدة الذكية</h3>
  ${[['اسم الصنف','اسم الصنف التجاري'],['المادة الفعالة','المادة الفعالة'],['السعر','سعر البيع (د.ك)']].map(x=>`<div class="mapping-row"><span>${x[0]}</span><select><option>${x[1]}</option></select></div>`).join('')}
  <div class="progress"><i></i></div><div class="progress-meta"><span>تمت معالجة 76%</span><span>6,402 من 8,426 صنف</span></div></div></div>`;
}

function ordersView() {
  return `<div class="orders-layout"><div class="order-form"><div class="form-grid">
  <div class="form-field"><label>اسم العميل</label><input value="سارة عبد الله" placeholder="اسم العميل"></div>
  <div class="form-field"><label>رقم الهاتف</label><input value="+965 5555 1234" dir="ltr"></div>
  <div class="form-field"><label>نوع الطلب</label><select><option>توصيل</option><option>حجز سريع</option></select></div>
  <div class="form-field"><label>منطقة التوصيل</label><select><option>السالمية</option><option>الفروانية</option><option>حولي</option></select></div>
  <div class="form-field full"><label>الأصناف المطلوبة</label><textarea>باراسيتامول 500 مجم × 2&#10;فيتامين سي 1000 مجم × 1</textarea></div>
  <div class="form-field full"><label>ملاحظات</label><textarea placeholder="ملاحظات إضافية للطلب"></textarea></div>
  </div></div><div class="order-summary"><h3>ملخص الطلب</h3><div class="summary-line"><span>عدد الأصناف</span><strong>3</strong></div><div class="summary-line"><span>قيمة الأصناف</span><strong>5.550 د.ك</strong></div><div class="summary-line"><span>رسوم التوصيل</span><strong>1.500 د.ك</strong></div><div class="summary-total"><span>الإجمالي</span><strong>7.050 د.ك</strong></div><button class="primary-btn" onclick="alert('تم تسجيل الطلب بنجاح')">تسجيل الطلب</button></div></div>`;
}

function appPage() {
  const isAdmin = role==='admin';
  document.body.innerHTML = `<div class="app-shell">
    <aside class="sidebar" id="sidebar"><div class="sidebar-head"><div class="brand-mark">${icons.logo}</div><div><strong>صيدلية النور</strong><span>نظام إدارة الصيدلية</span></div></div>
      <nav class="nav">
        <button class="nav-item ${route==='search'?'active':''}" data-route="search">${icons.search}<span>البحث السريع</span></button>
        <button class="nav-item ${route==='prescription'?'active':''}" data-route="prescription">${icons.camera}<span>قارئ الوصفات</span></button>
        ${isAdmin?`<button class="nav-item ${route==='upload'?'active':''}" data-route="upload">${icons.upload}<span>رفع الملفات</span></button>`:''}
        <div class="nav-label">الخدمات</div>
        <button class="nav-item ${route==='orders'?'active':''}" data-route="orders">${icons.clipboard}<span>طلبات العملاء</span></button>
        ${isAdmin?`<button class="nav-item" data-route="staff">${icons.users}<span>إدارة الموظفين</span></button><button class="nav-item" data-route="rules">${icons.settings}<span>قواعد التصنيف</span></button>`:''}
      </nav>
      <div class="sidebar-foot"><div class="user-mini"><div class="avatar">${isAdmin?'ن':'أ'}</div><div><strong>${isAdmin?'نورة الرشيد':'أحمد حسن'}</strong><small>${isAdmin?'مسؤولة النظام':'موظف صيدلي'}</small></div><button class="logout-btn" title="تسجيل الخروج">${icons.logout}</button></div></div>
    </aside>
    <main class="main"><header class="topbar"><div class="top-title"><button class="back-btn" onclick="historyBack()">${icons.back}</button><div><h1 id="pageTitle"></h1><p id="pageSubtitle"></p></div></div><div class="top-actions"><div class="shift-chip"><i></i><span>الوردية الصباحية</span></div><button class="icon-btn">${icons.bell}</button><button class="icon-btn mobile-menu" id="menuBtn">${icons.menu}</button></div></header><div class="content" id="content"></div></main>
  </div>`;
  document.querySelectorAll('.nav-item[data-route]').forEach(b=>b.onclick=()=>navigate(b.dataset.route));
  document.querySelector('.logout-btn').onclick=()=>loginPage();
  document.querySelector('#menuBtn').onclick=()=>document.querySelector('#sidebar').classList.toggle('open');
  renderRoute();
}

function renderRoute() {
  const titles = {search:['البحث السريع','ابحث في المخزون والأسعار'],prescription:['قارئ الوصفات الطبية','التقاط أو رفع صورة وصفة طبية'],upload:['رفع وتحديث الملفات','استيراد بيانات الوزارة والمخزون'],orders:['طلبات العملاء','تسجيل الحجز والتوصيل'],staff:['إدارة الموظفين','المستخدمون والصلاحيات'],rules:['قواعد التصنيف','إعدادات التصنيف والتسعير']};
  document.querySelector('#pageTitle').textContent=titles[route]?.[0]||titles.search[0];
  document.querySelector('#pageSubtitle').textContent=titles[route]?.[1]||titles.search[1];
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.route===route));
  const content=document.querySelector('#content');
  content.innerHTML= route==='search'?searchView():route==='prescription'?prescriptionView():route==='upload'?uploadView():route==='orders'?ordersView():`<div class="section-card" style="padding:24px"><h3>${titles[route][0]}</h3><p style="color:#7d8a95">هذه الشاشة جاهزة للإدارة في النسخة المخصّصة للصيدلية.</p></div>`;
  if(route==='search') {
    const search=document.querySelector('#quickSearch');
    search?.addEventListener('input',()=>{
      const q=search.value.trim().toLowerCase();
      document.querySelectorAll('.product-table tbody tr').forEach(row=>{
        row.style.display=row.textContent.toLowerCase().includes(q)?'':'none';
      });
    });
  }
  if(route==='upload') {
    const fileInput=document.querySelector('#excelFile');
    fileInput?.addEventListener('change',()=>{
      if(fileInput.files[0]) alert(`تم اختيار الملف: ${fileInput.files[0].name}`);
    });
  }
  if(route==='upload') document.querySelectorAll('.upload-tab').forEach(t=>t.onclick=()=>{document.querySelectorAll('.upload-tab').forEach(x=>x.classList.remove('active'));t.classList.add('active')});
  document.querySelector('#sidebar')?.classList.remove('open');
}

function navigate(r) {
  if(r==='upload' && role==='staff') r='search';
  if((r==='staff'||r==='rules') && role==='staff') r='search';
  route=r;
  history.pushState({route:r},'',`#${r}`);
  renderRoute();
}
function historyBack() { if(route==='search') return; navigate('search'); }
function processPrescription() { alert('تم محاكاة قراءة الوصفة ومطابقة الأدوية مع المخزون'); }

role=localStorage.getItem('role')||'admin';
window.onpopstate=()=>{route=location.hash.slice(1)||'search'; if(document.querySelector('.app-shell'))renderRoute();};
loginPage();
