import { z } from 'zod';

export const localizedTextSchema = z.object({
  ku: z.string().trim().min(1).max(160),
  ar: z.string().trim().max(160).default(''),
  en: z.string().trim().max(160).default(''),
});

export const unitSchema = z.enum(['piece', 'pack', 'box', 'carton', 'kg', 'g', 'liter', 'meter']);

export const barcodeEntrySchema = z.object({
  code: z.string().trim().min(3).max(48).regex(/^[a-zA-Z0-9._-]+$/),
  multiplier: z.number().finite().positive().max(10000),
  label: z.string().trim().max(40).optional(),
});

export const productInputSchema = z.object({
  sku: z.string().trim().min(1).max(40),
  nameKu: z.string().trim().min(1).max(140),
  nameAr: z.string().trim().max(140).optional(),
  nameEn: z.string().trim().max(140).optional(),
  categoryId: z.string().trim().min(1).max(60),
  brand: z.string().trim().max(60).optional(),
  barcode: z.string().trim().max(48).optional(),
  cartonBarcode: z.string().trim().max(48).optional(),
  cartonMultiplier: z.number().finite().min(1).max(10000).optional(),
  unit: unitSchema,
  costPriceIqd: z.number().finite().min(0).max(1_000_000_000),
  costPriceUsd: z.number().finite().min(0).max(1_000_000),
  sellingPriceIqd: z.number().finite().min(0).max(1_000_000_000),
  sellingPriceUsd: z.number().finite().min(0).max(1_000_000),
  priceLinkedToUsd: z.boolean().default(false),
  taxRate: z.number().finite().min(0).max(100).default(0),
  stock: z.number().finite().min(0).max(10_000_000),
  minStock: z.number().finite().min(0).max(1_000_000),
  expiryDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).or(z.literal('')).optional(),
  supplierId: z.string().trim().max(60).optional(),
  pluCode: z.string().trim().max(10).optional(),
  isScaleItem: z.boolean().optional(),
});

export const paymentEntrySchema = z.object({
  method: z.enum(['cash_iqd', 'cash_usd', 'card', 'transfer', 'credit']),
  amount: z.number().finite().min(0).max(10_000_000_000),
  currency: z.enum(['IQD', 'USD']),
  reference: z.string().trim().max(80).optional(),
});

export const customerSchema = z.object({
  name: z.string().trim().min(1).max(120),
  phone: z.string().trim().min(4).max(30),
  address: z.string().trim().max(200).optional(),
  group: z.enum(['retail', 'wholesale', 'vip']).default('retail'),
  creditLimitIqd: z.number().finite().min(0).max(10_000_000_000),
});

export const supplierSchema = z.object({
  companyName: z.string().trim().min(1).max(120),
  contactPerson: z.string().trim().max(100),
  phone: z.string().trim().min(4).max(30),
  address: z.string().trim().max(200).optional(),
  taxId: z.string().trim().max(50).optional(),
  currency: z.enum(['IQD', 'USD']).default('IQD'),
});

export const expenseSchema = z.object({
  category: z.enum(['rent', 'electricity', 'salaries', 'maintenance', 'delivery', 'misc']),
  title: z.string().trim().min(1).max(140),
  amountIqd: z.number().finite().min(0).max(10_000_000_000),
  amountUsd: z.number().finite().min(0).max(10_000_000),
  note: z.string().trim().max(300).optional(),
  receiptRef: z.string().trim().max(60).optional(),
});

export const exchangeRateSchema = z.object({
  ratePerUsd: z.number().finite().min(100).max(50_000),
  recalculateLinked: z.boolean(),
});

export const adminLoginSchema = z.object({
  email: z.string().trim().email().max(160),
  password: z.string().min(6).max(200),
});

export const staffSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().max(30).optional(),
  role: z.enum(['super_admin', 'branch_manager', 'inventory_clerk', 'accountant', 'cashier']),
  branchId: z.string().trim().min(1).max(60),
});

export function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  result.push(cur.trim());
  return result;
}
