import React from 'react';
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'ok' | 'err' | 'warn' | 'info';
}

export const GlassToaster: React.FC<{ items: ToastMessage[] }> = ({ items }) => {
  if (items.length === 0) return null;
  return (
    <div className="cx-toaster cx-no-print" role="status" aria-live="polite">
      {items.map((item) => (
        <div key={item.id} className={`cx-glass-strong cx-toast ${item.tone}`}>
          {item.tone === 'ok' && <CheckCircle2 size={17} />}
          {item.tone === 'err' && <AlertTriangle size={17} />}
          {item.tone === 'warn' && <AlertTriangle size={17} />}
          {item.tone === 'info' && <Info size={17} />}
          <span>{item.text}</span>
        </div>
      ))}
    </div>
  );
};
