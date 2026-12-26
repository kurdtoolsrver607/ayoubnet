import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { App } from './App';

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
              onClick={() => window.location.reload()}
            >
              دووبارەکردنەوە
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
    navigator.serviceWorker
      .register('/drugs/sw.js', { scope: '/drugs/' })
      .then((reg) => reg.update().catch(() => {}))
      .catch(() => {});
  });
}

const rootEl = document.getElementById('drugs-root');
if (rootEl) {
  createRoot(rootEl).render(
    <React.StrictMode>
      <DrugsErrorBoundary>
        <App />
      </DrugsErrorBoundary>
    </React.StrictMode>
  );
}
