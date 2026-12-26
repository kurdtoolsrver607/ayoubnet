import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { App } from './App';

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
      <App />
    </React.StrictMode>
  );
}
