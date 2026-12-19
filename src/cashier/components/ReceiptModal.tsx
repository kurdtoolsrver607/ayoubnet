import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Mail, MessageCircle, Printer, ReceiptText, Wallet, X } from 'lucide-react';
import { formatIqd, formatUsd } from '../core/currency';
import { buildWhatsAppUrl, sanitizeExternalUrl } from '../core/security';
import { formatDateTime, pickText, type Dict } from '../i18n';
import type { CashierLang, ReceiptWidth, SaleInvoice, StoreSettings } from '../types';

interface ReceiptModalProps {
  t: Dict;
  lang: CashierLang;
  invoice: SaleInvoice;
  settings: StoreSettings;
  onKickDrawer: () => void;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({
  t,
  lang,
  invoice,
  settings,
  onKickDrawer,
  onClose,
}) => {
  const [width, setWidth] = useState<ReceiptWidth>(settings.receiptWidth || '80mm');
  const [qrDataUrl, setQrDataUrl] = useState('');

  useEffect(() => {
    let mounted = true;
    const payload = JSON.stringify({ inv: invoice.invoiceNo, tot: invoice.grandTotalIqd, ts: invoice.createdAt });
    void QRCode.toDataURL(payload, { width: 120, margin: 1 })
      .then((url) => {
        if (mounted) setQrDataUrl(url);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [invoice]);

  const storeTitle = pickText(settings.storeName, lang, t.appName);
  const branchTitle = pickText(settings.branchName, lang);
  const footerText = pickText(settings.receiptFooter, lang, t.thankYou);

  const shareText = `${storeTitle}\n${t.invoiceNo}: ${invoice.invoiceNo}\n${t.date}: ${formatDateTime(invoice.createdAt, lang)}\n${t.grandTotal}: ${formatIqd(invoice.grandTotalIqd)} (${formatUsd(invoice.grandTotalUsd)})`;
  const waHref = sanitizeExternalUrl(buildWhatsAppUrl('', shareText));
  const mailHref = sanitizeExternalUrl(`mailto:?subject=${encodeURIComponent(`${t.receipt} ${invoice.invoiceNo}`)}&body=${encodeURIComponent(shareText)}`);

  return (
    <div className="cx-backdrop" onClick={onClose}>
      <div className="cx-glass-strong cx-modal cx-modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="cx-modal-head cx-no-print">
          <div className="cx-row">
            <ReceiptText size={19} className="cx-text-accent" />
            <h3 className="cx-modal-title">{t.receipt} · {invoice.invoiceNo}</h3>
          </div>
          <button type="button" className="cx-btn cx-btn-icon cx-btn-sm" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div className="cx-between cx-no-print">
          <div className="cx-seg">
            {(['80mm', '58mm', 'A4'] as ReceiptWidth[]).map((w) => (
              <button key={w} type="button" className={width === w ? 'active' : ''} onClick={() => setWidth(w)}>
                {w}
              </button>
            ))}
          </div>

          <div className="cx-row">
            <button type="button" className="cx-btn cx-btn-sm" onClick={onKickDrawer}>
              <Wallet size={14} /> {t.openDrawer}
            </button>
            <a className="cx-btn cx-btn-sm" href={waHref} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
              <MessageCircle size={14} /> {t.shareWhatsApp}
            </a>
            <a className="cx-btn cx-btn-sm" href={mailHref} style={{ textDecoration: 'none' }}>
              <Mail size={14} /> {t.shareEmail}
            </a>
            <button type="button" className="cx-btn cx-btn-primary cx-btn-sm" onClick={() => window.print()}>
              <Printer size={14} /> {t.print}
            </button>
          </div>
        </div>

        <div style={{ overflowX: 'auto', padding: '8px 0' }}>
          <div className={`cx-receipt-sheet cx-printable cx-receipt-${width}`} dir={lang === 'en' ? 'ltr' : 'rtl'}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontWeight: 800, fontSize: width === 'A4' ? '1.35rem' : '1.08rem' }}>{storeTitle}</div>
              {branchTitle && <div style={{ color: '#475569' }}>{branchTitle}</div>}
              {settings.address && <div style={{ color: '#475569' }}>{settings.address}</div>}
              {settings.phone && <div className="cx-mono" style={{ color: '#475569' }}>{settings.phone}</div>}
              {settings.taxId && <div style={{ color: '#475569' }}>Tax ID: {settings.taxId}</div>}
            </div>

            <div className="cx-receipt-divider" />

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6, flexWrap: 'wrap' }}>
              <span>{t.invoiceNo}: <strong className="cx-mono">{invoice.invoiceNo}</strong></span>
              <span>{formatDateTime(invoice.createdAt, lang)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6, flexWrap: 'wrap', marginTop: 2 }}>
              <span>{t.cashier}: {invoice.cashierName}</span>
              <span>{t.customer}: {invoice.customerName || t.walkInCustomer}</span>
            </div>

            <table>
              <thead>
                <tr>
                  <th>{t.item}</th>
                  <th>{t.qty}</th>
                  <th>{t.price}</th>
                  <th style={{ textAlign: 'end' }}>{t.total}</th>
                </tr>
              </thead>
              <tbody>
                {invoice.items.map((it) => {
                  const gross = it.unitPriceIqd * it.qty;
                  const disc = it.discountType === 'percent' ? (gross * it.discountValue) / 100 : it.discountValue;
                  const net = Math.max(0, gross - disc);
                  return (
                    <tr key={it.lineId}>
                      <td>
                        <div>{pickText(it.name, lang)}</div>
                        {it.variantName && <div style={{ fontSize: '0.85em', color: '#64748b' }}>{it.variantName}</div>}
                        {it.note && <div style={{ fontSize: '0.85em', color: '#64748b' }}>{it.note}</div>}
                      </td>
                      <td className="cx-mono">{it.qty}</td>
                      <td className="cx-mono">{formatIqd(it.unitPriceIqd, false)}</td>
                      <td className="cx-mono" style={{ textAlign: 'end' }}>{formatIqd(net, false)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{t.subtotal}</span>
                <span className="cx-mono">{formatIqd(invoice.subtotalIqd)}</span>
              </div>
              {invoice.itemDiscountsIqd > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>{t.itemDiscount}</span>
                  <span className="cx-mono">-{formatIqd(invoice.itemDiscountsIqd)}</span>
                </div>
              )}
              {invoice.billDiscountIqd > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>{t.billDiscount}</span>
                  <span className="cx-mono">-{formatIqd(invoice.billDiscountIqd)}</span>
                </div>
              )}
              {invoice.taxIqd > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>{t.tax}</span>
                  <span className="cx-mono">{formatIqd(invoice.taxIqd)}</span>
                </div>
              )}
              {invoice.roundingAdjustmentIqd !== 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>{t.rounding}</span>
                  <span className="cx-mono">{formatIqd(invoice.roundingAdjustmentIqd)}</span>
                </div>
              )}
              <div className="cx-receipt-divider" />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.15em' }}>
                <span>{t.grandTotal}</span>
                <span className="cx-mono">{formatIqd(invoice.grandTotalIqd)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
                <span>{t.usdEquivalent}</span>
                <span className="cx-mono">{formatUsd(invoice.grandTotalUsd)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#475569' }}>
                <span>{t.tendered}</span>
                <span className="cx-mono">{formatIqd(invoice.tenderedIqd)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                <span>{t.change}</span>
                <span className="cx-mono">{formatIqd(invoice.changeIqd)}</span>
              </div>
            </div>

            {qrDataUrl && (
              <div style={{ textAlign: 'center', marginTop: 10 }}>
                <img src={qrDataUrl} alt={invoice.invoiceNo} style={{ width: 92, height: 92 }} />
                <div className="cx-mono" style={{ fontSize: '0.82em', color: '#64748b' }}>{invoice.invoiceNo}</div>
              </div>
            )}

            <div className="cx-receipt-divider" />
            <div style={{ textAlign: 'center', fontWeight: 600 }}>{footerText}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
