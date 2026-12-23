import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles.css';
import App from './App';

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/items/sw.js', { scope: '/items/' })
      .then((reg) => reg.update().catch(() => {}))
      .catch(() => {});
  });
}

const rootEl = document.getElementById('items-root');
if (rootEl) {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
