import React from 'react';
import ReactDOM from 'react-dom/client';
import './cashier.css';
import { CashierApp } from './CashierApp';

const rootEl = document.getElementById('cashier-root');
if (rootEl) {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <CashierApp />
    </React.StrictMode>
  );
}
