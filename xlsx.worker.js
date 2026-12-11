import * as XLSX from '@keep-lts/xlsx';

let rows = [];
let acknowledgeChunk = null;

function parseNumber(value) {
  if (typeof value === 'number') return value;
  const normalized = String(value ?? '')
    .replace(/[٠-٩]/g, digit => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
    .replace(/[۰-۹]/g, digit => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/,/g, '.')
    .replace(/[^\d.-]/g, '');
  if (!normalized || !Number.isFinite(Number(normalized))) return null;
  return Number(normalized);
}

function parseBool(value, field) {
  const text = String(value ?? '').trim().toLowerCase();
  if (field === 'cold') {
    if (/ثلاجة|مبرد|2\s*[-–/]\s*8|cold|refrigerat/.test(text)) return true;
    if (/لا|غير مبرد|حرارة الغرفة|ambient|room temperature/.test(text)) return false;
  } else {
    if (/بوصف|بموجب وصف|وصفه|prescription|\brx\b/.test(text)) return true;
    if (/بدون وصف|صرف حر|\botc\b|لا يتطلب وصف/.test(text)) return false;
  }
  if (['نعم', 'true', 'yes', '1'].includes(text)) return true;
  if (['لا', 'false', 'no', '0'].includes(text)) return false;
  return null;
}

function parseDate(value) {
  if (!value) return null;
  if (value instanceof Date && !Number.isNaN(value.valueOf())) return value.toISOString().slice(0, 10);
  const text = String(value).trim();
  const dmy = text.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  if (dmy) {
    const [, day, month, year] = dmy;
    const parsed = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
    if (parsed.getUTCDate() === Number(day) && parsed.getUTCMonth() === Number(month) - 1) return parsed.toISOString().slice(0, 10);
    return null;
  }

  function classifyCategory(name, activeIngredient, explicitCategory) {
    const explicit = String(explicitCategory || '').trim();
    if (explicit) return explicit;
    const text = `${name} ${activeIngredient}`.toLowerCase();
    if (/كريم|مرطب|سيروم|شامبو|واقي شمس|تفتيح|بشرة|شعر|جل الاستحمام|مزيل عرق|سكن كير|skincare|cream|lotion|serum|sunscreen/.test(text)) {
      return 'سكن كير';
    }
    if (/مكمل|فيتامين|زنك|حديد|كالسيوم|فيتامين|supplement|vitamin/.test(text)) {
      return 'فيتامينات ومكملات';
    }
    if (/ماسكارا|روج|كونسيلر|بودرة|مكياج|تجميل|makeup|lipstick/.test(text)) {
      return 'تجميل';
    }
    if (/ملقط|شاش|ضماد|ميزان|كمامة|قفاز|جهاز قياس|مستهلكات طبية|gauze|mask/.test(text)) {
      return 'مستلزمات طبية';
    }
    return 'أدوية';
  }
  const date = new Date(text);
  return Number.isNaN(date.valueOf()) ? null : date.toISOString().slice(0, 10);
}

function mapRow(row, mappings, source) {
  const value = field => mappings[field] ? row[mappings[field]] : '';
  const name = String(value('name') || '').trim();
  if (!name) return null;
  const product = { name };
  for (const [field, property] of [['ingredient', 'active_ingredient'], ['barcode', 'barcode']]) {
    const text = String(value(field) || '').trim();
    if (text) product[property] = text;
  }
  const price = parseNumber(value('price'));
  if (price !== null && price >= 0) product.price = price;
  const quantity = parseNumber(value('quantity'));
  if (quantity !== null && quantity >= 0 && source === 'inventory') product.quantity = Math.trunc(quantity);
  const activeIngredient = String(value('ingredient') || '').trim();
  if (activeIngredient) product.active_ingredient = activeIngredient;
  const explicitCategory = mappings.category ? String(value('category') || '').trim() : '';
  product.category = source === 'moh'
    ? (explicitCategory || 'أدوية')
    : classifyCategory(name, activeIngredient, explicitCategory);
  for (const [field, property] of [['rx', 'requires_prescription'], ['cold', 'refrigerated']]) {
    if (mappings[field] && String(value(field)).trim()) {
      const parsed = parseBool(value(field), field);
      if (parsed !== null) product[property] = parsed;
    }
  }
  const expiry = parseDate(value('expiry'));
  if (expiry) product.expiry_date = expiry;
  return product;
}

async function loadWorkbook(buffer, extension) {
  try {
    let workbook;
    if (extension === 'csv') {
      let csv;
      try {
        csv = new TextDecoder('utf-8', { fatal: true }).decode(buffer);
      } catch {
        csv = new TextDecoder('windows-1256').decode(buffer);
      }
      workbook = XLSX.read(csv.replace(/^\uFEFF/, ''), { type: 'string', cellDates: true, dense: true });
    } else {
      workbook = XLSX.read(buffer, { type: 'array', cellDates: true, dense: true });
    }
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    if (!sheet) throw new Error('الملف لا يحتوي على ورقة بيانات.');
    rows = XLSX.utils.sheet_to_json(sheet, { defval: '', raw: false, dateNF: 'yyyy-mm-dd' });
    if (!rows.length) throw new Error('لا توجد صفوف بيانات في الورقة الأولى.');
    const headers = Object.keys(rows[0]);
    if (!headers.length) throw new Error('تعذّر التعرف على عناوين الأعمدة.');
    self.postMessage({ type: 'preview', headers, rowCount: rows.length, sample: rows.slice(0, 3) });
  } catch (error) {
    self.postMessage({ type: 'error', message: error.message || 'تعذّرت قراءة الملف.' });
  }
}

async function importRows(message) {
  let skipped = 0;
  let sent = 0;
  try {
    for (let offset = 0; offset < rows.length; offset += 250) {
      const chunk = [];
      for (const row of rows.slice(offset, offset + 250)) {
        const mapped = mapRow(row, message.mappings, message.source);
        if (mapped) chunk.push(mapped);
        else skipped++;
      }
      if (!chunk.length) continue;
      await new Promise(resolve => {
        acknowledgeChunk = resolve;
        self.postMessage({ type: 'chunk', chunk, processed: Math.min(offset + 250, rows.length) });
      });
      sent += chunk.length;
    }
    rows = [];
    self.postMessage({ type: 'complete', importedCount: sent, skippedCount: skipped });
  } catch (error) {
    self.postMessage({ type: 'error', message: error.message || 'فشل تحويل الصفوف.' });
  }
}

self.onmessage = event => {
  const message = event.data;
  if (message.type === 'ack') {
    acknowledgeChunk?.();
    acknowledgeChunk = null;
  } else if (message.type === 'load') {
    loadWorkbook(message.buffer, message.extension);
  } else if (message.type === 'import') {
    importRows(message);
  }
};
