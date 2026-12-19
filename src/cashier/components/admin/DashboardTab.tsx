import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Download, Printer } from 'lucide-react';
import { formatIqd, formatUsd, iqdToUsd } from '../../core/currency';
import { csvEscapeCell } from '../../core/security';
import { formatDateOnly, pickText, type Dict } from '../../i18n';
import type { CashierDatabaseSnapshot, CashierLang } from '../../types';

const CHART_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#06b6d4', '#f43f5e'];

interface DashboardTabProps {
  t: Dict;
  lang: CashierLang;
  dbState: CashierDatabaseSnapshot;
}

export const DashboardTab: React.FC<DashboardTabProps> = ({ t, lang, dbState }) => {
  const [rangeDays, setRangeDays] = useState<7 | 30 | 90>(30);

  const stats = useMemo(() => {
    const now = Date.now();
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const todayMs = startOfToday.getTime();
    const weekMs = now - 7 * 86400_000;
    const monthMs = now - 30 * 86400_000;
    const rangeMs = now - rangeDays * 86400_000;

    const validInvoices = dbState.invoices.filter((i) => i.status !== 'voided');
    const ranged = validInvoices.filter((i) => i.createdAt >= rangeMs);

    const sumSales = (arr: typeof validInvoices) => arr.reduce((s, i) => s + i.grandTotalIqd, 0);
    const sumProfit = (arr: typeof validInvoices) => arr.reduce((s, i) => s + i.profitIqd, 0);

    const todaySales = sumSales(validInvoices.filter((i) => i.createdAt >= todayMs));
    const weekSales = sumSales(validInvoices.filter((i) => i.createdAt >= weekMs));
    const monthSales = sumSales(validInvoices.filter((i) => i.createdAt >= monthMs));
    const rangeSales = sumSales(ranged);
    const grossProfit = sumProfit(ranged);
    const totalExpenses = dbState.expenses
      .filter((e) => e.createdAt >= rangeMs)
      .reduce((s, e) => s + e.amountIqd, 0);
    const netProfit = grossProfit - totalExpenses;
    const grossMargin = rangeSales > 0 ? Number(((grossProfit / rangeSales) * 100).toFixed(1)) : 0;
    const avgBasket = ranged.length > 0 ? Math.round(rangeSales / ranged.length) : 0;
    const outstandingDebt = dbState.customers.reduce((s, c) => s + Math.max(0, c.balanceIqd), 0);
    const lowStockCount = dbState.products.filter((p) => p.stock <= p.minStock).length;

    const soonMs = now + 30 * 86400_000;
    const expiringCount = dbState.products.filter((p) => p.expiryDate && new Date(p.expiryDate).getTime() <= soonMs).length;

    // Sales trend grouped by day
    const dayMap = new Map<string, { day: string; sales: number; profit: number }>();
    for (const inv of ranged) {
      const key = formatDateOnly(inv.createdAt, lang);
      const prev = dayMap.get(key) || { day: key, sales: 0, profit: 0 };
      prev.sales += inv.grandTotalIqd;
      prev.profit += inv.profitIqd;
      dayMap.set(key, prev);
    }
    const trend = Array.from(dayMap.values()).slice(-14);

    // Payment breakdown
    const payMap = new Map<string, number>();
    for (const inv of ranged) {
      for (const p of inv.payments) {
        payMap.set(p.method, (payMap.get(p.method) || 0) + p.iqdEquivalent);
      }
    }
    const payments = Array.from(payMap.entries()).map(([name, value]) => ({ name, value }));

    // Top products
    const prodMap = new Map<string, { name: string; sales: number; qty: number }>();
    const soldIds = new Set<string>();
    for (const inv of ranged) {
      for (const it of inv.items) {
        soldIds.add(it.productId);
        const key = it.productId;
        const prev = prodMap.get(key) || { name: pickText(it.name, lang).slice(0, 18), sales: 0, qty: 0 };
        prev.sales += it.unitPriceIqd * it.qty;
        prev.qty += it.qty;
        prodMap.set(key, prev);
      }
    }
    const topProducts = Array.from(prodMap.values()).sort((a, b) => b.sales - a.sales).slice(0, 6);
    const deadStock = dbState.products.filter((p) => p.stock > 0 && !soldIds.has(p.id)).slice(0, 8);

    // Cashier performance
    const cashierMap = new Map<string, { name: string; sales: number; count: number }>();
    for (const inv of ranged) {
      const prev = cashierMap.get(inv.cashierName) || { name: inv.cashierName, sales: 0, count: 0 };
      prev.sales += inv.grandTotalIqd;
      prev.count += 1;
      cashierMap.set(inv.cashierName, prev);
    }
    const cashiers = Array.from(cashierMap.values()).sort((a, b) => b.sales - a.sales);

    return {
      todaySales,
      weekSales,
      monthSales,
      grossProfit,
      totalExpenses,
      netProfit,
      grossMargin,
      txCount: ranged.length,
      avgBasket,
      outstandingDebt,
      lowStockCount,
      expiringCount,
      trend,
      payments,
      topProducts,
      deadStock,
      cashiers,
    };
  }, [dbState, rangeDays, lang]);

  const exportCsv = () => {
    const headers = ['InvoiceNo', 'Date', 'Cashier', 'Customer', 'TotalIQD', 'ProfitIQD', 'Status'];
    const rows = dbState.invoices.map((i) => [
      csvEscapeCell(i.invoiceNo),
      csvEscapeCell(new Date(i.createdAt).toISOString()),
      csvEscapeCell(i.cashierName),
      csvEscapeCell(i.customerName || 'Walk-in'),
      csvEscapeCell(i.grandTotalIqd),
      csvEscapeCell(i.profitIqd),
      csvEscapeCell(i.status),
    ].join(','));
    const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cashier-sales-report-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="cx-between cx-no-print">
        <div className="cx-seg">
          {([7, 30, 90] as const).map((d) => (
            <button key={d} type="button" className={rangeDays === d ? 'active' : ''} onClick={() => setRangeDays(d)}>
              {d}d
            </button>
          ))}
        </div>
        <div className="cx-row">
          <button type="button" className="cx-btn cx-btn-sm" onClick={exportCsv}>
            <Download size={14} /> {t.exportCsv}
          </button>
          <button type="button" className="cx-btn cx-btn-sm" onClick={() => window.print()}>
            <Printer size={14} /> {t.print}
          </button>
        </div>
      </div>

      <div className="cx-printable" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="cx-kpi-grid">
          <div className="cx-glass cx-kpi-card">
            <span className="cx-kpi-label">{t.todaySales}</span>
            <span className="cx-kpi-val cx-text-emerald">{formatIqd(stats.todaySales)}</span>
            <span className="cx-kpi-sub cx-mono">{formatUsd(iqdToUsd(stats.todaySales, dbState.settings.exchangeRate))}</span>
          </div>
          <div className="cx-glass cx-kpi-card">
            <span className="cx-kpi-label">{t.weekSales} / {t.monthSales}</span>
            <span className="cx-kpi-val">{formatIqd(stats.weekSales)}</span>
            <span className="cx-kpi-sub cx-mono">{t.monthSales}: {formatIqd(stats.monthSales)}</span>
          </div>
          <div className="cx-glass cx-kpi-card">
            <span className="cx-kpi-label">{t.netProfit}</span>
            <span className={`cx-kpi-val ${stats.netProfit >= 0 ? 'cx-text-emerald' : 'cx-text-danger'}`}>
              {formatIqd(stats.netProfit)}
            </span>
            <span className="cx-kpi-sub">{t.grossMargin}: {stats.grossMargin}%</span>
          </div>
          <div className="cx-glass cx-kpi-card">
            <span className="cx-kpi-label">{t.transactions}</span>
            <span className="cx-kpi-val">{stats.txCount}</span>
            <span className="cx-kpi-sub">{t.avgBasket}: {formatIqd(stats.avgBasket)}</span>
          </div>
          <div className="cx-glass cx-kpi-card">
            <span className="cx-kpi-label">{t.outstandingDebt}</span>
            <span className="cx-kpi-val cx-text-amber">{formatIqd(stats.outstandingDebt)}</span>
            <span className="cx-kpi-sub">{dbState.customers.filter((c) => c.balanceIqd > 0).length} {t.customers}</span>
          </div>
          <div className="cx-glass cx-kpi-card">
            <span className="cx-kpi-label">{t.lowStock} / {t.expiringSoon}</span>
            <span className="cx-kpi-val cx-text-danger">{stats.lowStockCount}</span>
            <span className="cx-kpi-sub">{t.expiringSoon}: {stats.expiringCount}</span>
          </div>
        </div>

        <div className="cx-charts-grid">
          <div className="cx-glass cx-panel">
            <div className="cx-panel-head">
              <h3 className="cx-panel-title">{t.salesTrend}</h3>
            </div>
            <div style={{ width: '100%', height: 240 }}>
              <ResponsiveContainer>
                <LineChart data={stats.trend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip formatter={(v) => formatIqd(Number(v ?? 0))} />
                  <Line type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2.5} dot={false} />
                  <Line type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="cx-glass cx-panel">
            <div className="cx-panel-head">
              <h3 className="cx-panel-title">{t.paymentBreakdown}</h3>
            </div>
            <div style={{ width: '100%', height: 240 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={stats.payments} dataKey="value" nameKey="name" innerRadius={56} outerRadius={86} paddingAngle={3}>
                    {stats.payments.map((entry, idx) => (
                      <Cell key={entry.name} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => formatIqd(Number(v ?? 0))} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="cx-glass cx-panel">
            <div className="cx-panel-head">
              <h3 className="cx-panel-title">{t.topProducts}</h3>
            </div>
            <div style={{ width: '100%', height: 240 }}>
              <ResponsiveContainer>
                <BarChart data={stats.topProducts}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip formatter={(v) => formatIqd(Number(v ?? 0))} />
                  <Bar dataKey="sales" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="cx-glass cx-panel">
            <div className="cx-panel-head">
              <h3 className="cx-panel-title">{t.profitVsExpense}</h3>
            </div>
            <div style={{ width: '100%', height: 240 }}>
              <ResponsiveContainer>
                <BarChart data={[{ label: t.netProfit, grossProfit: stats.grossProfit, expenses: stats.totalExpenses }]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                  <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip formatter={(v) => formatIqd(Number(v ?? 0))} />
                  <Bar dataKey="grossProfit" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="expenses" fill="#f43f5e" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="cx-charts-grid">
          <div className="cx-glass cx-panel">
            <div className="cx-panel-head"><h3 className="cx-panel-title">{t.cashierPerf}</h3></div>
            <div className="cx-table-wrap">
              <table className="cx-table">
                <thead><tr><th>{t.cashier}</th><th>{t.transactions}</th><th>{t.total}</th></tr></thead>
                <tbody>
                  {stats.cashiers.map((c) => (
                    <tr key={c.name}>
                      <td>{c.name}</td>
                      <td className="cx-mono">{c.count}</td>
                      <td className="cx-mono cx-text-emerald">{formatIqd(c.sales)}</td>
                    </tr>
                  ))}
                  {stats.cashiers.length === 0 && <tr><td colSpan={3} className="cx-meta">{t.noData}</td></tr>}
                </tbody>
              </table>
            </div>
          </div>

          <div className="cx-glass cx-panel">
            <div className="cx-panel-head"><h3 className="cx-panel-title">{t.deadStock}</h3></div>
            <div className="cx-table-wrap">
              <table className="cx-table">
                <thead><tr><th>{t.productName}</th><th>{t.sku}</th><th>{t.stock}</th></tr></thead>
                <tbody>
                  {stats.deadStock.map((p) => (
                    <tr key={p.id}>
                      <td>{pickText(p.name, lang)}</td>
                      <td className="cx-mono">{p.sku}</td>
                      <td className="cx-mono">{p.stock}</td>
                    </tr>
                  ))}
                  {stats.deadStock.length === 0 && <tr><td colSpan={3} className="cx-meta">{t.noData}</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
