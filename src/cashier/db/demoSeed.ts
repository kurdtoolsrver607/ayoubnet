import type { CashierDatabaseSnapshot, StoreSettings } from '../types';
import { DEFAULT_EXCHANGE_RATE, iqdToUsd, usdToIqd } from '../core/currency';
import { DEFAULT_ROLE_PERMISSIONS } from '../core/permissions';
import { AUTHORIZED_ADMIN_EMAIL } from '../core/security';

function daysFromNow(days: number): string {
  const d = new Date(Date.now() + days * 86_400_000);
  return d.toISOString().slice(0, 10);
}

export function createDefaultSettings(): StoreSettings {
  return {
    storeName: {
      ku: 'مۆڵ و مارکێتی ئەیوبی',
      ar: 'مول وسوبرماركت أيوبي',
      en: 'Ayoubi Market & Mall',
    },
    branchName: {
      ku: 'لقی سەرەکی — هەولێر',
      ar: 'الفرع الرئيسي — أربيل',
      en: 'Main Branch — Erbil',
    },
    address: 'شەقامی ١٠٠ مەتری، هەولێر',
    phone: '0750 123 4567',
    taxId: 'IQ-TAX-2027-001',
    defaultTaxRate: 0,
    taxEnabledByDefault: false,
    exchangeRate: DEFAULT_EXCHANGE_RATE,
    roundingRule: '250',
    receiptWidth: '80mm',
    receiptFooter: {
      ku: 'سوپاس بۆ بازاڕکردن لای ئێمە! گەڕاندنەوە تا ٤٨ کاتژمێر بە پسوڵە.',
      ar: 'شكراً لتسوقكم معنا! الاستبدال والاسترجاع خلال 48 ساعة مع الفاتورة.',
      en: 'Thank you for shopping with us! Returns accepted within 48h with receipt.',
    },
    loyaltyPointsPer1000Iqd: 1,
    idleLockMinutes: 30,
    scaleBarcodePrefix: '20',
    scalePluLength: 5,
    scaleValueMode: 'weight_grams',
    defaultWarehouseId: 'wh_main',
    updatedAt: Date.now(),
  };
}

export function createInitialDemoSnapshot(): CashierDatabaseSnapshot {
  const now = Date.now();
  const rate = DEFAULT_EXCHANGE_RATE;
  const settings = createDefaultSettings();

  const warehouses = [
    {
      id: 'wh_main',
      name: { ku: 'نهۆمی سەرەکی مۆڵ', ar: 'صالة المول الرئيسية', en: 'Main Mall Floor' },
      code: 'MAIN',
      address: 'Floor 1',
      phone: '0750 123 4567',
      isDefault: true,
      isDemo: true,
    },
    {
      id: 'wh_back',
      name: { ku: 'کۆگای پشتەوە', ar: 'المخزن الخلفي', en: 'Back Storage' },
      code: 'BACK',
      address: 'Zone B',
      isDemo: true,
    },
    {
      id: 'wh_cold',
      name: { ku: 'ژووری سارد', ar: 'غرفة التبريد', en: 'Cold Room' },
      code: 'COLD',
      address: 'Zone C',
      isDemo: true,
    },
  ];

  const categories = [
    { id: 'cat_bev', name: { ku: 'خواردنەوە', ar: 'مشروبات', en: 'Beverages' }, iconKey: 'cup', color: '#0284c7', sortOrder: 1, isDemo: true },
    { id: 'cat_groc', name: { ku: 'خۆراک و کەلوپەل', ar: 'بقالة', en: 'Groceries' }, iconKey: 'basket', color: '#059669', sortOrder: 2, isDemo: true },
    { id: 'cat_dairy', name: { ku: 'شیرەمەنی', ar: 'ألبان', en: 'Dairy' }, iconKey: 'milk', color: '#2563eb', sortOrder: 3, isDemo: true },
    { id: 'cat_fresh', name: { ku: 'تەرازوو و میوە', ar: 'ميزان وفواكه', en: 'Fresh & Scale' }, iconKey: 'scale', color: '#16a34a', sortOrder: 4, isDemo: true },
    { id: 'cat_snack', name: { ku: 'چەرەس و شیرینی', ar: 'حلويات ومكسرات', en: 'Snacks & Sweets' }, iconKey: 'cookie', color: '#d97706', sortOrder: 5, isDemo: true },
    { id: 'cat_home', name: { ku: 'پاککەرەوە و ماڵ', ar: 'منظفات ومنزل', en: 'Household' }, iconKey: 'home', color: '#0891b2', sortOrder: 6, isDemo: true },
    { id: 'cat_elec', name: { ku: 'ئەلیکترۆنیات', ar: 'إلكترونيات', en: 'Electronics' }, iconKey: 'cpu', color: '#334155', sortOrder: 7, isDemo: true },
    { id: 'cat_style', name: { ku: 'جلوبەرگ و جوانکاری', ar: 'أزياء وتجميل', en: 'Fashion & Beauty' }, iconKey: 'shirt', color: '#be123c', sortOrder: 8, isDemo: true },
  ];

  const suppliers = [
    {
      id: 'sup_1',
      companyName: 'کۆمپانیای کوردستان بۆ بازرگانی خۆراک',
      contactPerson: 'ڕێباز ئەحمەد',
      phone: '0750 444 1122',
      address: 'هەولێر - گەنجی',
      taxId: 'KRG-4410',
      currency: 'IQD' as const,
      payableIqd: 1_250_000,
      payableUsd: 0,
      isDemo: true,
      createdAt: now - 30 * 86_400_000,
    },
    {
      id: 'sup_2',
      companyName: 'Zanko Electronics Distribution',
      contactPerson: 'Karwan Mustafa',
      phone: '0770 888 3344',
      address: 'Sulaymaniyah',
      taxId: 'IQ-EL-902',
      currency: 'USD' as const,
      payableIqd: 0,
      payableUsd: 840,
      isDemo: true,
      createdAt: now - 25 * 86_400_000,
    },
  ];

  const makeProd = (p: {
    id: string;
    sku: string;
    ku: string;
    ar: string;
    en: string;
    cat: string;
    brand?: string;
    bc: string;
    cb?: string;
    cm?: number;
    unit: 'piece' | 'pack' | 'box' | 'carton' | 'kg' | 'g' | 'liter' | 'meter';
    costIqd: number;
    sellIqd: number;
    linkedUsd?: boolean;
    stock: number;
    minStock: number;
    expiry?: string;
    sup?: string;
    fav?: boolean;
    color: string;
    plu?: string;
    scale?: boolean;
    variants?: Array<{ id: string; name: string; sku: string; barcode?: string; priceDeltaIqd: number; stock: number }>;
  }) => ({
    id: p.id,
    sku: p.sku,
    name: { ku: p.ku, ar: p.ar, en: p.en },
    categoryId: p.cat,
    brand: p.brand,
    barcodes: [
      { code: p.bc, multiplier: 1, label: p.unit },
      ...(p.cb ? [{ code: p.cb, multiplier: p.cm || 12, label: 'carton' }] : []),
    ],
    pluCode: p.plu,
    isScaleItem: p.scale,
    unit: p.unit,
    costPriceIqd: p.costIqd,
    costPriceUsd: iqdToUsd(p.costIqd, rate),
    sellingPriceIqd: p.sellIqd,
    sellingPriceUsd: iqdToUsd(p.sellIqd, rate),
    priceLinkedToUsd: Boolean(p.linkedUsd),
    taxRate: 0,
    stock: p.stock,
    warehouseStock: {
      wh_main: Math.ceil(p.stock * 0.65),
      wh_back: Math.floor(p.stock * 0.35),
      wh_cold: p.cat === 'cat_dairy' || p.cat === 'cat_fresh' ? Math.max(0, Math.floor(p.stock * 0.3)) : 0,
    },
    minStock: p.minStock,
    expiryDate: p.expiry,
    supplierId: p.sup || 'sup_1',
    variants: p.variants,
    favorite: Boolean(p.fav),
    colorTag: p.color,
    isDemo: true,
    updatedAt: now,
  });

  const products = [
    makeProd({ id: 'p_01', sku: 'BEV-001', ku: 'ئاوی مێرۆ ٣٣٠مل', ar: 'مياه ميرو 330 مل', en: 'Water 330ml', cat: 'cat_bev', brand: 'Mero', bc: '6281001000011', cb: '6281001000019', cm: 24, unit: 'piece', costIqd: 175, sellIqd: 250, stock: 340, minStock: 48, expiry: daysFromNow(300), fav: true, color: '#0284c7' }),
    makeProd({ id: 'p_02', sku: 'BEV-002', ku: 'پێپسی ٣٣٠مل', ar: 'بيبسي 330 مل', en: 'Pepsi Can 330ml', cat: 'cat_bev', brand: 'Pepsi', bc: '6281001000028', cb: '6281001000026', cm: 24, unit: 'piece', costIqd: 520, sellIqd: 750, stock: 210, minStock: 36, expiry: daysFromNow(220), fav: true, color: '#1d4ed8' }),
    makeProd({ id: 'p_03', sku: 'BEV-003', ku: 'چای سێلانی مەحمود ٥٠٠گ', ar: 'شاي محمود سيلاني 500غ', en: 'Mahmood Tea 500g', cat: 'cat_bev', brand: 'Mahmood', bc: '6281001000035', unit: 'pack', costIqd: 6200, sellIqd: 7750, stock: 48, minStock: 10, expiry: daysFromNow(540), fav: true, color: '#0f766e' }),
    makeProd({ id: 'p_04', sku: 'BEV-004', ku: 'قاوەی نێسکافێ گۆڵد ٢٠٠گ', ar: 'نسكافيه جولد 200غ', en: 'Nescafe Gold 200g', cat: 'cat_bev', brand: 'Nescafe', bc: '6281001000042', unit: 'piece', costIqd: 11500, sellIqd: 14500, stock: 18, minStock: 8, expiry: daysFromNow(400), color: '#b45309' }),
    makeProd({ id: 'p_05', sku: 'GRC-001', ku: 'برنجی مەحمود ٥کیلۆ', ar: 'أرز محمود 5 كغم', en: 'Basmati Rice 5kg', cat: 'cat_groc', brand: 'Mahmood', bc: '6281002000018', unit: 'pack', costIqd: 11250, sellIqd: 13500, stock: 64, minStock: 15, expiry: daysFromNow(600), fav: true, color: '#059669' }),
    makeProd({ id: 'p_06', sku: 'GRC-002', ku: 'ڕۆنی زەیتون ١لیتر', ar: 'زيت زيتون 1 لتر', en: 'Olive Oil 1L', cat: 'cat_groc', brand: 'Kurdistan', bc: '6281002000025', unit: 'liter', costIqd: 9500, sellIqd: 12000, stock: 26, minStock: 8, expiry: daysFromNow(45), color: '#15803d' }),
    makeProd({ id: 'p_07', sku: 'GRC-003', ku: 'شەکر ١کیلۆ', ar: 'سكر أبيض 1 كغم', en: 'White Sugar 1kg', cat: 'cat_groc', bc: '6281002000032', unit: 'kg', costIqd: 1200, sellIqd: 1500, stock: 110, minStock: 20, fav: true, color: '#475569' }),
    makeProd({ id: 'p_08', sku: 'GRC-004', ku: 'دۆشاوی تەماتە ٨٠٠گ', ar: 'معجون طماطم 800غ', en: 'Tomato Paste 800g', cat: 'cat_groc', bc: '6281002000049', unit: 'piece', costIqd: 1850, sellIqd: 2500, stock: 8, minStock: 15, expiry: daysFromNow(180), color: '#dc2626' }),
    makeProd({ id: 'p_09', sku: 'DRY-001', ku: 'ماستی کوردی ١کیلۆ', ar: 'لبن كردي طازج 1 كغم', en: 'Fresh Yogurt 1kg', cat: 'cat_dairy', bc: '6281003000015', unit: 'piece', costIqd: 1600, sellIqd: 2250, stock: 34, minStock: 10, expiry: daysFromNow(12), fav: true, color: '#2563eb' }),
    makeProd({ id: 'p_10', sku: 'DRY-002', ku: 'شیری پاستۆریزە ١لیتر', ar: 'حليب مبستر 1 لتر', en: 'Fresh Milk 1L', cat: 'cat_dairy', bc: '6281003000022', unit: 'liter', costIqd: 1450, sellIqd: 2000, stock: 7, minStock: 12, expiry: daysFromNow(18), color: '#0369a1' }),
    makeProd({ id: 'p_11', sku: 'FRS-001', ku: 'سێوی سوور (تەرازوو)', ar: 'تفاح أحمر (ميزان)', en: 'Red Apples (Scale)', cat: 'cat_fresh', bc: '2000101', plu: '00101', scale: true, unit: 'kg', costIqd: 1400, sellIqd: 2250, stock: 85, minStock: 15, expiry: daysFromNow(25), fav: true, color: '#16a34a' }),
    makeProd({ id: 'p_12', sku: 'FRS-002', ku: 'فستقی برژاو (تەرازوو)', ar: 'فستق محمص (ميزان)', en: 'Roasted Pistachios', cat: 'cat_fresh', bc: '2000105', plu: '00105', scale: true, unit: 'kg', costIqd: 18500, sellIqd: 24000, stock: 22, minStock: 5, expiry: daysFromNow(150), fav: true, color: '#65a30d' }),
    makeProd({ id: 'p_13', sku: 'SNK-001', ku: 'چپس لێیز کلاسیک', ar: 'شيبس ليز كلاسيك', en: 'Lays Classic Chips', cat: 'cat_snack', bc: '6281004000012', unit: 'piece', costIqd: 500, sellIqd: 750, stock: 140, minStock: 25, expiry: daysFromNow(160), fav: true, color: '#d97706' }),
    makeProd({ id: 'p_14', sku: 'SNK-002', ku: 'شۆکۆلاتەی کیندەر', ar: 'شوكولاتة كيندر', en: 'Kinder Chocolate Pack', cat: 'cat_snack', bc: '6281004000029', unit: 'pack', costIqd: 1900, sellIqd: 2500, stock: 55, minStock: 12, expiry: daysFromNow(190), color: '#ea580c' }),
    makeProd({ id: 'p_15', sku: 'HOM-001', ku: 'پاوەدەری جلشۆر ٣کیلۆ', ar: 'مسحوق غسيل 3 كغم', en: 'Laundry Detergent 3kg', cat: 'cat_home', bc: '6281005000019', unit: 'pack', costIqd: 7200, sellIqd: 9500, stock: 31, minStock: 8, color: '#0891b2' }),
    makeProd({ id: 'p_16', sku: 'ELC-001', ku: 'شاحنەی خێرای USB-C 65W', ar: 'شاحن سريع USB-C 65W', en: 'Fast Charger 65W USB-C', cat: 'cat_elec', brand: 'Anker', bc: '6281006000016', unit: 'piece', costIqd: usdToIqd(16, rate), sellIqd: usdToIqd(24, rate), linkedUsd: true, stock: 24, minStock: 5, sup: 'sup_2', color: '#334155' }),
    makeProd({ id: 'p_17', sku: 'ELC-002', ku: 'گوێبیستی بێسیمی بلوتووس', ar: 'سماعات بلوتوث لاسلكية', en: 'Wireless Earbuds Pro', cat: 'cat_elec', brand: 'SoundCore', bc: '6281006000023', unit: 'piece', costIqd: usdToIqd(28, rate), sellIqd: usdToIqd(42, rate), linkedUsd: true, stock: 14, minStock: 4, sup: 'sup_2', color: '#1e293b' }),
    makeProd({
      id: 'p_18',
      sku: 'FAS-001',
      ku: 'تیشێرتی قوماشی پرێمیۆم',
      ar: 'تيشيرت قطن فاخر',
      en: 'Premium Cotton T-Shirt',
      cat: 'cat_style',
      brand: 'Ayoubi Wear',
      bc: '6281007000013',
      unit: 'piece',
      costIqd: 9000,
      sellIqd: 15000,
      stock: 42,
      minStock: 8,
      color: '#be123c',
      variants: [
        { id: 'v_s_blk', name: 'S / Black', sku: 'FAS-001-SB', priceDeltaIqd: 0, stock: 12 },
        { id: 'v_m_blk', name: 'M / Black', sku: 'FAS-001-MB', priceDeltaIqd: 0, stock: 16 },
        { id: 'v_l_wht', name: 'L / White', sku: 'FAS-001-LW', priceDeltaIqd: 1000, stock: 14 },
      ],
    }),
  ];

  const customers = [
    {
      id: 'cust_1',
      name: 'هاوکار محەمەد',
      phone: '0750 321 9876',
      address: 'هەولێر - شۆڕش',
      group: 'vip' as const,
      creditLimitIqd: 500_000,
      balanceIqd: 85_000,
      storeCreditIqd: 0,
      loyaltyPoints: 420,
      totalSpendIqd: 1_840_000,
      ledger: [
        {
          id: 'ldg_1',
          type: 'sale_credit' as const,
          amountIqd: 85_000,
          currency: 'IQD' as const,
          originalAmount: 85_000,
          invoiceNo: 'INV-2027-0001',
          note: 'فرۆشتنی قەرز',
          createdAt: now - 3 * 86_400_000,
        },
      ],
      isDemo: true,
      createdAt: now - 40 * 86_400_000,
    },
    {
      id: 'cust_2',
      name: 'سارا کەریم',
      phone: '0770 555 0199',
      address: 'هەولێر - بەختیاری',
      group: 'wholesale' as const,
      creditLimitIqd: 1_500_000,
      balanceIqd: 240_000,
      storeCreditIqd: 15_000,
      loyaltyPoints: 980,
      totalSpendIqd: 4_200_000,
      ledger: [
        {
          id: 'ldg_2',
          type: 'sale_credit' as const,
          amountIqd: 240_000,
          currency: 'IQD' as const,
          originalAmount: 240_000,
          invoiceNo: 'INV-2027-0002',
          note: 'کڕینی جوملە',
          createdAt: now - 6 * 86_400_000,
        },
      ],
      isDemo: true,
      createdAt: now - 60 * 86_400_000,
    },
  ];

  // Sample historical sales for vibrant dashboard charts
  const invoices = Array.from({ length: 12 }).map((_, idx) => {
    const daysAgo = idx < 4 ? 0 : idx < 8 ? idx - 3 : idx;
    const ts = now - daysAgo * 86_400_000 - (idx % 5) * 3_600_000;
    const p1 = products[idx % products.length];
    const p2 = products[(idx + 3) % products.length];
    const q1 = (idx % 3) + 1;
    const q2 = (idx % 2) + 1;
    const sub = p1.sellingPriceIqd * q1 + p2.sellingPriceIqd * q2;
    const cost = p1.costPriceIqd * q1 + p2.costPriceIqd * q2;
    const method = (['cash_iqd', 'cash_usd', 'card', 'transfer', 'cash_iqd'] as const)[idx % 5];
    const grand = sub;
    return {
      id: `inv_demo_${idx + 1}`,
      invoiceNo: `INV-2027-${String(idx + 1).padStart(4, '0')}`,
      branchId: 'wh_main',
      shiftId: 'shf_demo_1',
      cashierUid: idx % 2 === 0 ? 'staff_cashier_1' : 'staff_cashier_2',
      cashierName: idx % 2 === 0 ? 'ئاریان عەلی' : 'نەورۆز جەمال',
      customerId: idx % 4 === 0 ? 'cust_1' : undefined,
      customerName: idx % 4 === 0 ? 'هاوکار محەمەد' : undefined,
      items: [
        {
          lineId: `ln_${idx}_1`,
          productId: p1.id,
          sku: p1.sku,
          name: p1.name,
          unit: p1.unit,
          qty: q1,
          multiplier: 1,
          unitPriceIqd: p1.sellingPriceIqd,
          originalPriceIqd: p1.sellingPriceIqd,
          costPriceIqd: p1.costPriceIqd,
          discountType: 'percent' as const,
          discountValue: 0,
          taxRate: 0,
        },
        {
          lineId: `ln_${idx}_2`,
          productId: p2.id,
          sku: p2.sku,
          name: p2.name,
          unit: p2.unit,
          qty: q2,
          multiplier: 1,
          unitPriceIqd: p2.sellingPriceIqd,
          originalPriceIqd: p2.sellingPriceIqd,
          costPriceIqd: p2.costPriceIqd,
          discountType: 'percent' as const,
          discountValue: 0,
          taxRate: 0,
        },
      ],
      subtotalIqd: sub,
      itemDiscountsIqd: 0,
      billDiscountType: 'percent' as const,
      billDiscountValue: 0,
      billDiscountIqd: 0,
      taxEnabled: false,
      taxIqd: 0,
      roundingAdjustmentIqd: 0,
      grandTotalIqd: grand,
      grandTotalUsd: iqdToUsd(grand, rate),
      exchangeRate: rate,
      payments: [
        {
          method,
          amount: method === 'cash_usd' ? iqdToUsd(grand, rate) : grand,
          currency: method === 'cash_usd' ? ('USD' as const) : ('IQD' as const),
          iqdEquivalent: grand,
        },
      ],
      tenderedIqd: grand,
      changeIqd: 0,
      creditAmountIqd: 0,
      profitIqd: grand - cost,
      status: 'completed' as const,
      createdAt: ts,
      synced: true,
      isDemo: true,
    };
  });

  const expenses = [
    {
      id: 'exp_1',
      category: 'electricity' as const,
      title: 'مۆلیدە و کارەبا',
      amountIqd: 185_000,
      amountUsd: iqdToUsd(185_000, rate),
      userName: 'ئاریان عەلی',
      createdAt: now - 2 * 86_400_000,
      isDemo: true,
      synced: true,
    },
    {
      id: 'exp_2',
      category: 'delivery' as const,
      title: 'گەیاندنی کاڵای کۆگا',
      amountIqd: 45_000,
      amountUsd: iqdToUsd(45_000, rate),
      userName: 'نەورۆز جەمال',
      createdAt: now - 86_400_000,
      isDemo: true,
      synced: true,
    },
  ];

  const promotions = [
    {
      id: 'promo_1',
      code: 'AYOUBI10',
      title: { ku: 'داشکاندنی ١٠٪', ar: 'خصم 10%', en: '10% Welcome Discount' },
      type: 'percent' as const,
      value: 10,
      minCartIqd: 25_000,
      active: true,
    },
    {
      id: 'promo_2',
      code: 'BOGO1',
      title: { ku: 'دوان بکڕە یەکێک دیاری', ar: 'اشترِ 2 واحصل على 1 مجاناً', en: 'Buy 2 Get 1' },
      type: 'bogo' as const,
      value: 1,
      minCartIqd: 0,
      buyQty: 2,
      getQty: 1,
      categoryId: 'cat_bev',
      active: true,
    },
  ];

  const staff = [
    {
      id: 'staff_admin',
      name: 'Super Admin',
      email: AUTHORIZED_ADMIN_EMAIL,
      role: 'super_admin' as const,
      active: true,
      branchId: 'wh_main',
      createdAt: now - 60 * 86_400_000,
    },
    {
      id: 'staff_cashier_1',
      name: 'ئاریان عەلی',
      email: 'aryan@ayoubi.site',
      phone: '0750 111 2233',
      role: 'cashier' as const,
      active: true,
      branchId: 'wh_main',
      createdAt: now - 20 * 86_400_000,
    },
    {
      id: 'staff_cashier_2',
      name: 'نەورۆز جەمال',
      email: 'nawroz@ayoubi.site',
      phone: '0750 444 5566',
      role: 'branch_manager' as const,
      active: true,
      branchId: 'wh_main',
      createdAt: now - 15 * 86_400_000,
    },
  ];

  return {
    products,
    categories,
    warehouses,
    invoices,
    returns: [],
    movements: [],
    stocktakes: [],
    suppliers,
    purchaseOrders: [],
    customers,
    promotions,
    shifts: [],
    expenses,
    heldCarts: [],
    staff,
    rolePermissions: structuredClone(DEFAULT_ROLE_PERMISSIONS),
    rateLogs: [
      {
        id: 'rl_init',
        oldRate: 1680,
        newRate: 1680,
        recalculatedPrices: false,
        userEmail: 'system',
        createdAt: now - 7 * 86_400_000,
      },
    ],
    auditLogs: [],
    settings,
    syncQueue: [],
    demoSeeded: true,
  };
}
