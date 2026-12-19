import React, { useState } from 'react';
import { Clock, Plus, Receipt, Trash2 } from 'lucide-react';
import { formatIqd, iqdToUsd } from '../../core/currency';
import { formatDateTime, type Dict } from '../../i18n';
import { expenseSchema } from '../../validation';
import type { CashierDatabaseSnapshot, CashierLang, ExpenseRecord } from '../../types';

interface ShiftsExpensesTabProps {
  t: Dict;
  lang: CashierLang;
  dbState: CashierDatabaseSnapshot;
  adminEmail: string;
  onAddExpense: (expense: Omit<ExpenseRecord, 'id' | 'createdAt' | 'synced'>) => void;
  onDeleteExpense: (id: string) => void;
}

const EXPENSE_CATS: ExpenseRecord['category'][] = ['rent', 'electricity', 'salaries', 'maintenance', 'delivery', 'misc'];

export const ShiftsExpensesTab: React.FC<ShiftsExpensesTabProps> = ({
  t,
  lang,
  dbState,
  adminEmail,
  onAddExpense,
  onDeleteExpense,
}) => {
  const [cat, setCat] = useState<ExpenseRecord['category']>('electricity');
  const [title, setTitle] = useState('');
  const [amountIqd, setAmountIqd] = useState('');
  const [note, setNote] = useState('');

  const addExpense = () => {
    const num = Number(amountIqd) || 0;
    const parsed = expenseSchema.safeParse({
      category: cat,
      title,
      amountIqd: num,
      amountUsd: iqdToUsd(num, dbState.settings.exchangeRate),
      note,
    });
    if (!parsed.success) return;
    onAddExpense({
      category: parsed.data.category,
      title: parsed.data.title,
      amountIqd: Math.round(parsed.data.amountIqd),
      amountUsd: parsed.data.amountUsd,
      note: parsed.data.note,
      userName: adminEmail,
      isDemo: false,
    });
    setTitle('');
    setAmountIqd('');
    setNote('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="cx-glass cx-panel">
        <div className="cx-panel-head">
          <div className="cx-row"><Clock size={18} className="cx-text-accent" /><h3 className="cx-panel-title">{t.shift} ({t.xReport} / {t.zReport})</h3></div>
        </div>
        <div className="cx-table-wrap">
          <table className="cx-table">
            <thead>
              <tr>
                <th>Shift #</th>
                <th>{t.cashier}</th>
                <th>{t.date}</th>
                <th>{t.openingFloat}</th>
                <th>{t.expectedCash}</th>
                <th>{t.variance}</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {dbState.shifts.map((sh) => (
                <tr key={sh.id}>
                  <td className="cx-mono" style={{ fontWeight: 700 }}>{sh.shiftNo}</td>
                  <td>{sh.cashierName}</td>
                  <td className="cx-meta">{formatDateTime(sh.openedAt, lang)}</td>
                  <td className="cx-mono">{formatIqd(sh.openingFloatIqd)}</td>
                  <td className="cx-mono">{formatIqd(sh.expectedCashIqd)}</td>
                  <td className={`cx-mono ${(sh.varianceIqd || 0) === 0 ? 'cx-text-emerald' : 'cx-text-amber'}`}>
                    {sh.status === 'closed' ? formatIqd(sh.varianceIqd || 0) : '—'}
                  </td>
                  <td>{sh.status}</td>
                </tr>
              ))}
              {dbState.shifts.length === 0 && <tr><td colSpan={7} className="cx-meta">{t.noData}</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <div className="cx-glass cx-panel">
        <div className="cx-panel-head">
          <div className="cx-row"><Receipt size={18} className="cx-text-danger" /><h3 className="cx-panel-title">{t.expenses}</h3></div>
        </div>

        <div className="cx-form-grid" style={{ marginBottom: 14 }}>
          <select className="cx-select" value={cat} onChange={(e) => setCat(e.target.value as ExpenseRecord['category'])}>
            {EXPENSE_CATS.map((c) => <option key={c} value={c}>{t.expenseCats[c]}</option>)}
          </select>
          <input className="cx-input" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input type="number" min="0" className="cx-input cx-mono" placeholder="IQD" value={amountIqd} onChange={(e) => setAmountIqd(e.target.value)} />
          <input className="cx-input" placeholder={t.note} value={note} onChange={(e) => setNote(e.target.value)} />
          <button type="button" className="cx-btn cx-btn-primary" onClick={addExpense}><Plus size={14} /> {t.addExpense}</button>
        </div>

        <div className="cx-table-wrap">
          <table className="cx-table">
            <thead><tr><th>{t.date}</th><th>{t.category}</th><th>Title</th><th>Amount</th><th /></tr></thead>
            <tbody>
              {dbState.expenses.map((ex) => (
                <tr key={ex.id}>
                  <td className="cx-meta">{formatDateTime(ex.createdAt, lang)}</td>
                  <td>{t.expenseCats[ex.category]}</td>
                  <td>{ex.title}</td>
                  <td className="cx-mono cx-text-danger">{formatIqd(ex.amountIqd)}</td>
                  <td style={{ textAlign: 'end' }}>
                    <button type="button" className="cx-btn cx-btn-icon cx-btn-sm cx-btn-danger" onClick={() => onDeleteExpense(ex.id)}>
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
              {dbState.expenses.length === 0 && <tr><td colSpan={5} className="cx-meta">{t.noData}</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
