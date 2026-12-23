import * as XLSX from 'xlsx';
import type { CompanyLocation, ItemRecord, Lang, LocationType, Warehouse } from './types';
import { formatLocationLabel } from './search';
import { uid, normalizeDigits } from './feedback';

export function exportItemsToExcel(
  items: ItemRecord[],
  companyLocations: CompanyLocation[],
  lang: Lang,
  filename = 'ayoubi-items-export.xlsx'
): void {
  const rows: Array<Record<string, string | number>> = [];
  let idx = 1;

  for (const item of items) {
    const locs = item.locations?.length ? item.locations : [null];
    for (const loc of locs) {
      rows.push({
        '#': idx++,
        [lang === 'en' ? 'Item Name' : lang === 'ar' ? 'اسم الصنف' : 'ناوی ئایتم']: item.name,
        [lang === 'en' ? 'Scientific Name' : lang === 'ar' ? 'الاسم العلمي' : 'ناوی زانستی']: item.scientificName || '',
        [lang === 'en' ? 'Company' : lang === 'ar' ? 'الشركة' : 'شەریکە']: item.company || '',
        [lang === 'en' ? 'Warehouse' : lang === 'ar' ? 'المخزن' : 'مەخزەن']: loc?.warehouseName || '',
        [lang === 'en' ? 'Location' : lang === 'ar' ? 'الموقع' : 'شوێن']: loc ? formatLocationLabel(loc.type, loc.number, lang) : '',
        [lang === 'en' ? 'Type' : lang === 'ar' ? 'النوع' : 'جۆر']: loc ? (loc.type === 'skip' ? 'skip' : 'shelf') : '',
        [lang === 'en' ? 'Number' : lang === 'ar' ? 'الرقم' : 'ژمارە']: loc?.number || '',
        [lang === 'en' ? 'Barcode' : lang === 'ar' ? 'الباركود' : 'بارکۆد']: item.barcode || '',
        [lang === 'en' ? 'Buy Price' : lang === 'ar' ? 'سعر الشراء' : 'نرخی کڕین']: item.buyPrice ?? '',
        [lang === 'en' ? 'Sell Price' : lang === 'ar' ? 'سعر البيع' : 'نرخی فرۆشتن']: item.sellPrice ?? '',
        [lang === 'en' ? 'Quantity' : lang === 'ar' ? 'الكمية' : 'بڕ']: (loc?.quantity ?? item.quantity) ?? '',
        [lang === 'en' ? 'Expiry Date' : lang === 'ar' ? 'تاريخ الانتهاء' : 'بەسەرچوون']: loc?.expiryDate || item.expiryDate || '',
        [lang === 'en' ? 'Batch' : 'Batch']: loc?.batch || item.batch || '',
        [lang === 'en' ? 'Note' : lang === 'ar' ? 'ملاحظة' : 'تێبینی']: loc?.note || item.note || '',
      });
    }
  }

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(rows);
  XLSX.utils.book_append_sheet(wb, ws, 'Items');

  if (companyLocations.length > 0) {
    const compRows = companyLocations.map((cl, i) => ({
      '#': i + 1,
      Company: cl.company,
      Warehouse: cl.warehouseName,
      Type: cl.locationType,
      Number: cl.number,
      Note: cl.note || '',
    }));
    const wsComp = XLSX.utils.json_to_sheet(compRows);
    XLSX.utils.book_append_sheet(wb, wsComp, 'Companies');
  }

  XLSX.writeFile(wb, filename);
}

export interface ParsedImportRow {
  name: string;
  scientificName?: string;
  company?: string;
  warehouseName?: string;
  type: LocationType;
  number: string;
  barcode?: string;
  buyPrice?: number | null;
  sellPrice?: number | null;
  quantity?: number | null;
  expiryDate?: string;
  batch?: string;
  note?: string;
}

function pickField(row: Record<string, unknown>, keys: string[]): string {
  const entries = Object.entries(row);
  for (const k of keys) {
    const found = entries.find(([ek]) => ek.trim().toLowerCase() === k.toLowerCase());
    if (found && found[1] !== null && found[1] !== undefined && String(found[1]).trim() !== '') {
      return String(found[1]).trim();
    }
  }
  return '';
}

function parseOptionalNumber(raw: string): number | null {
  if (!raw) return null;
  const cleaned = normalizeDigits(raw).replace(/[, ]+/g, '');
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
}

export async function parseExcelImportFile(file: File): Promise<ParsedImportRow[]> {
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, { type: 'array' });
  const sheetName = wb.SheetNames[0];
  if (!sheetName) return [];
  const ws = wb.Sheets[sheetName];
  const rawRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, { defval: '' });

  const parsed: ParsedImportRow[] = [];
  for (const row of rawRows) {
    const name = pickField(row, ['Item Name', 'Name', 'Item', 'اسم الصنف', 'الصنف', 'ناوی ئایتم', 'ئایتم']);
    if (!name) continue;

    const rawType = pickField(row, ['Type', 'Location Type', 'النوع', 'جۆر']).toLowerCase();
    const rawLoc = pickField(row, ['Location', 'Spot', 'الموقع', 'شوێن']);
    const rawNum = pickField(row, ['Number', 'No', 'Num', 'الرقم', 'ژمارە']);

    let type: LocationType = 'shelf';
    let number = normalizeDigits(rawNum);

    if (rawType.includes('skip') || rawType.includes('سکێپ') || rawType.includes('سكيب') || rawLoc.includes('سکێپ') || rawLoc.includes('سكيب') || rawLoc.toLowerCase().includes('skip')) {
      type = 'skip';
    }
    if (!number && rawLoc) {
      const m = normalizeDigits(rawLoc).match(/[0-9]+(?:-[a-zA-Z0-9]+)?/);
      number = m ? m[0] : rawLoc;
    }

    parsed.push({
      name,
      scientificName: pickField(row, ['Scientific Name', 'Scientific', 'الاسم العلمي', 'ناوی زانستی']) || undefined,
      company: pickField(row, ['Company', 'Brand', 'الشركة', 'شەریکە']) || undefined,
      warehouseName: pickField(row, ['Warehouse', 'المخزن', 'مەخزەن']) || undefined,
      type,
      number: number || '1',
      barcode: normalizeDigits(pickField(row, ['Barcode', 'EAN', 'UPC', 'الباركود', 'بارکۆد'])) || undefined,
      buyPrice: parseOptionalNumber(pickField(row, ['Buy Price', 'Cost', 'سعر الشراء', 'نرخی کڕین'])),
      sellPrice: parseOptionalNumber(pickField(row, ['Sell Price', 'Price', 'سعر البيع', 'نرخی فرۆشتن'])),
      quantity: parseOptionalNumber(pickField(row, ['Quantity', 'Qty', 'الكمية', 'بڕ'])),
      expiryDate: pickField(row, ['Expiry Date', 'Expiry', 'EXP', 'تاريخ الانتهاء', 'بەسەرچوون']) || undefined,
      batch: pickField(row, ['Batch', 'Lot', 'باتش']) || undefined,
      note: pickField(row, ['Note', 'Notes', 'ملاحظة', 'تێبینی']) || undefined,
    });
  }
  return parsed;
}

export function buildItemsFromImport(
  rows: ParsedImportRow[],
  warehouses: Warehouse[],
  actorUid: string,
  actorName: string
): ItemRecord[] {
  const defaultWh = warehouses[0] || { id: 'wh_main', name: 'مەخزەنی سەرەکی', createdAt: Date.now() };
  const now = Date.now();
  const byKey = new Map<string, ItemRecord>();

  for (const r of rows) {
    const wh =
      warehouses.find((w) => r.warehouseName && w.name.toLowerCase() === r.warehouseName.toLowerCase()) ||
      defaultWh;
    const key = `${r.name.toLowerCase()}|${(r.company || '').toLowerCase()}|${(r.barcode || '').toLowerCase()}`;
    const loc = {
      id: uid('loc'),
      warehouseId: wh.id,
      warehouseName: wh.name,
      type: r.type,
      number: r.number,
      quantity: r.quantity ?? null,
      batch: r.batch,
      expiryDate: r.expiryDate,
      note: r.note,
      addedAt: now,
      addedBy: actorUid,
      addedByName: actorName,
    };

    const existing = byKey.get(key);
    if (existing) {
      existing.locations.push(loc);
    } else {
      byKey.set(key, {
        id: uid('itm'),
        name: r.name,
        scientificName: r.scientificName,
        company: r.company,
        barcode: r.barcode,
        buyPrice: r.buyPrice ?? null,
        sellPrice: r.sellPrice ?? null,
        currency: 'IQD',
        quantity: r.quantity ?? null,
        expiryDate: r.expiryDate,
        batch: r.batch,
        note: r.note,
        locations: [loc],
        createdAt: now,
        updatedAt: now,
        createdBy: actorUid,
        createdByName: actorName,
        updatedBy: actorUid,
        updatedByName: actorName,
      });
    }
  }

  return Array.from(byKey.values());
}
