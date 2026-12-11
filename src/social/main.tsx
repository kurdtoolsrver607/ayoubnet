import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './social.css';
import { SocialApp } from './SocialApp';

const rootEl = document.getElementById('kuchat-root');
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <SocialApp />
    </StrictMode>
  );
}
