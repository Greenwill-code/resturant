import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import './styles/global.css';

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefersReduced) {
  document.documentElement.classList.add('no-motion');
}

const root = createRoot(document.getElementById('root')!);
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);

// graceful exit if GSAP fails to boot reveals
window.addEventListener('error', () => {
  document.querySelectorAll<HTMLElement>('.reveal-up').forEach((el) => {
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
});
