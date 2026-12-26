import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles.css';
import { App } from './App';

declare global {
  interface Window {
    __drugsMounted?: boolean;
    __drugsClearCacheAndReload?: () => void;
  }
}

class DrugsErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { error: string | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(err: Error) {
    return { error: err?.message || 'Unexpected error' };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="dg-auth-page">
          <div className="dg-auth-card" style={{ textAlign: 'center' }}>
            <h1 className="dg-auth-title" style={{ marginTop: 0 }}>درەگس</h1>
            <p className="dg-auth-sub">{this.state.error}</p>
            <button
              type="button"
              className="dg-btn dg-btn-primary dg-btn-block"
              onClick={() => {
                if (typeof window.__drugsClearCacheAndReload === 'function') {
                  window.__drugsClearCacheAndReload();
                } else {
                  window.location.reload();
                }
              }}
            >
              نوێکردنەوەی خێرا
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    try {
      navigator.serviceWorker
        .register('/drugs/sw.js', { scope: '/drugs/', updateViaCache: 'none' })
        .then((reg) => reg.update().catch(() => {}))
        .catch(() => {});
    } catch {
      // ignore SW registration failures on restricted WebViews
    }
  });
}

function mountDrugs() {
  const rootEl = document.getElementById('drugs-root');
  if (!rootEl) return;
  try {
    ReactDOM.createRoot(rootEl).render(
      <React.StrictMode>
        <DrugsErrorBoundary>
          <App />
        </DrugsErrorBoundary>
      </React.StrictMode>
    );
    window.__drugsMounted = true;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    rootEl.textContent = '';
    const card = document.createElement('div');
    card.style.cssText = 'min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;text-align:center;font-family:Vazirmatn,sans-serif;background:#f4f7f7;color:#0f172a;';
    const title = document.createElement('div');
    title.style.cssText = 'font-size:1.25rem;font-weight:700;';
    title.textContent = 'درەگس';
    const desc = document.createElement('div');
    desc.style.cssText = 'font-size:0.86rem;color:#b91c1c;max-width:340px;word-break:break-word;';
    desc.textContent = msg;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.style.cssText = 'padding:10px 20px;border:none;border-radius:10px;background:#0f766e;color:#fff;font-size:0.9rem;font-weight:600;cursor:pointer;';
    btn.textContent = 'نوێکردنەوەی خێرا';
    btn.onclick = () => {
      if (typeof window.__drugsClearCacheAndReload === 'function') {
        window.__drugsClearCacheAndReload();
      } else {
        window.location.reload();
      }
    };
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(btn);
    rootEl.appendChild(card);
  }
}

mountDrugs();
