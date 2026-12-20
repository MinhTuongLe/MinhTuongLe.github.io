/**
 * Sticky header scroll progress bar, scroll-spy active section links
 * (clearing active state in the Hero region), responsive mobile menu,
 * and OS-aware shortcut label.
 */

export function initNavigation() {
  const progressBar = document.getElementById('scrollProgress');
  const primaryNav = document.getElementById('primaryNavLinks');
  const navThumb = primaryNav?.querySelector('.nav-thumb');
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav-links a');
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const firstSection = sections[0];
  const mobileToggle = document.getElementById('mobileNavToggle');
  const mobilePanel = document.getElementById('mobileNavPanel');
  const cmdKbd = document.getElementById('cmdShortcutLabel');
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  // OS-aware keyboard shortcut badge
  if (cmdKbd) {
    const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
    cmdKbd.textContent = isMac ? '⌘K' : 'Ctrl K';
  }

  const syncNavThumb = () => {
    if (!primaryNav || !navThumb) return;
    const activeLink = primaryNav.querySelector('a.active');
    if (!activeLink || primaryNav.offsetParent === null) {
      primaryNav.classList.remove('has-thumb');
      return;
    }
    const offsetLeft = activeLink.offsetLeft - 3;
    navThumb.style.width = `${activeLink.offsetWidth}px`;
    navThumb.style.transform = `translateX(${offsetLeft}px)`;
    primaryNav.classList.add('has-thumb');
  };

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const isMatch = Boolean(id) && link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', isMatch);
    });
    syncNavThumb();
  };

  window.addEventListener('resize', syncNavThumb);
  document.fonts?.ready?.then(syncNavThumb);

  const resolveActiveSection = () => {
    if (sections.length === 0) return null;
    const scrollTop = window.scrollY;
    const probeY = scrollTop + Math.min(200, Math.round(window.innerHeight * 0.28));

    if (firstSection && probeY < firstSection.offsetTop) {
      return null;
    }

    if (scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 4) {
      return sections[sections.length - 1].id;
    }

    let currentId = firstSection.id;
    for (const sec of sections) {
      if (probeY >= sec.offsetTop) {
        currentId = sec.id;
      }
    }
    return currentId;
  };

  let lastActiveId = undefined;

  // Reading progress hairline + deterministic scroll-spy
  const handleScroll = () => {
    const scrollTop = window.scrollY;
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct.toFixed(1)}%`;
    }

    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('is-visible', scrollTop > 520);
    }

    const nextActiveId = resolveActiveSection();
    if (nextActiveId !== lastActiveId) {
      lastActiveId = nextActiveId;
      setActiveLink(nextActiveId);
    }
  };

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile navigation toggle
  if (mobileToggle && mobilePanel) {
    const setMobileOpen = (open) => {
      mobilePanel.classList.toggle('open', open);
      mobileToggle.setAttribute('aria-expanded', String(open));
    };

    mobileToggle.addEventListener('click', () => {
      const isOpen = mobilePanel.classList.contains('open');
      setMobileOpen(!isOpen);
    });

    mobilePanel.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileOpen(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 880) setMobileOpen(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    });
  }
}
