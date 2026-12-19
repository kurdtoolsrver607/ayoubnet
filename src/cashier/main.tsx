import React from 'react';
import ReactDOM from 'react-dom/client';
import './cashier.css';
import { CashierApp } from './CashierApp';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class CashierErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error?.message || 'Unexpected error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            padding: 24,
            background: '#080d16',
            color: '#f1f5f9',
            textAlign: 'center',
          }}
        >
          <h2 style={{ margin: 0 }}>Ayoubi Cashier</h2>
          <p style={{ margin: 0, color: '#fda4af', maxWidth: 500, direction: 'ltr' }}>{this.state.message}</p>
          <button
            type="button"
            className="cx-btn cx-btn-primary"
            onClick={() => window.location.reload()}
          >
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const rootEl = document.getElementById('cashier-root');
if (rootEl) {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <CashierErrorBoundary>
        <CashierApp />
      </CashierErrorBoundary>
    </React.StrictMode>
  );
}
