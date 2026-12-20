/**
 * Portfolio Application Bootstrapper
 */

import { PROFILE } from './data/portfolio.js';
import { copyToClipboard } from './modules/clipboard.js';
import { initNavigation } from './modules/navigation.js';
import { initSandboxes } from './modules/sandboxes.js';
import { initCaseStudies } from './modules/caseStudies.js';
import { initCommandPalette } from './modules/commandPalette.js';
import { initTheme } from './modules/theme.js';

const TELEMETRY_JSON = JSON.stringify(
  {
    experience: '~3 Years (10/2023 – Present)',
    coreStack: ['React.js', 'TypeScript', 'React Native'],
    apps: { delivered: '12+', stores: 3 },
    domains: ['Payments', 'BLE IoT', 'EdTech', 'QMS'],
    english: 'TOEIC 805 / 990',
  },
  null,
  2
);

function flashButtonLabel(btn, nextText = 'Copied ✓') {
  const labelEl = btn.querySelector('[data-copy-label]');
  if (!labelEl) return;
  const original = labelEl.textContent;
  labelEl.textContent = nextText;
  setTimeout(() => {
    labelEl.textContent = original;
  }, 1800);
}

function initEmailTriggers() {
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await copyToClipboard(PROFILE.email, `Copied ${PROFILE.email}`);
      flashButtonLabel(btn);
    });
  });
}

function initTelemetrySwitch() {
  const modeBtns = document.querySelectorAll('[data-telemetry-mode]');
  const tableView = document.getElementById('telemetryTableView');
  const jsonView = document.getElementById('telemetryJsonView');
  const copyJsonBtn = document.getElementById('copyTelemetryJson');
  if (modeBtns.length === 0 || !tableView || !jsonView) return;

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.telemetryMode;
      const isJson = mode === 'json';
      modeBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      tableView.hidden = isJson;
      jsonView.hidden = !isJson;
      if (copyJsonBtn) copyJsonBtn.hidden = !isJson;
    });
  });

  copyJsonBtn?.addEventListener('click', async () => {
    await copyToClipboard(TELEMETRY_JSON, 'Copied PROFILE_TELEMETRY.JSON');
    flashButtonLabel(copyJsonBtn);
  });
}

function initSurfaceSheen() {
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canHover || reducedMotion) return;

  const cards = document.querySelectorAll('.project-card, .lab-card, .exp-card, .skill-group');
  cards.forEach((card) => {
    card.addEventListener(
      'pointermove',
      (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
      },
      { passive: true }
    );
  });
}

function initScrollReveal() {
  const items = Array.from(document.querySelectorAll('[data-reveal]'));
  if (items.length === 0) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  document.documentElement.classList.add('js-reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      let batchIndex = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.style.setProperty('--reveal-delay', `${batchIndex * 55}ms`);
        el.classList.add('is-revealed');
        observer.unobserve(el);
        batchIndex++;
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  const themeApi = initTheme();
  initNavigation();
  initSandboxes();
  const caseApi = initCaseStudies();
  initCommandPalette({ ...caseApi, toggleTheme: themeApi.toggleTheme });
  initEmailTriggers();
  initTelemetrySwitch();
  initSurfaceSheen();
  initScrollReveal();
});
