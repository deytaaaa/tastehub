(async () => {
  // Inject navbar from components into pages that have the placeholder
  try {
    const placeholder = document.getElementById('navbar-placeholder');
    if (placeholder) {
      const res = await fetch('./components/navbar.html');
      if (res.ok) placeholder.innerHTML = await res.text();
    }
  } catch (e) {}
  // Theme toggle
  const toggle = document.getElementById('theme-toggle');
  const html = document.documentElement;

  const setIcon = () => {
    if (!toggle) return;
    const isDark = html.classList.contains('dark');
    toggle.querySelector('span')?.replaceWith(document.createTextNode(isDark ? '☀️' : '🌙'));
  };

  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') html.classList.add('dark');
    if (saved === 'light') html.classList.remove('dark');
  } catch (e) {}
  setIcon();

  if (toggle) {
    toggle.addEventListener('click', () => {
      html.classList.toggle('dark');
      try {
        localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
      } catch (e) {}
      setIcon();
    });
  }

  // Navbar behavior: homepage vs other pages
  const navbar = document.getElementById('navbar');
  const isHomePage = document.body.classList.contains('home-page');
  if (navbar) {
    if (!isHomePage) {
      // Force a solid dark navbar on non-home pages
      navbar.classList.remove('bg-transparent');
      navbar.classList.add('bg-[#1C1917]', 'shadow-md');
    } else {
      // Home page: transparent at top, become solid after scroll
      navbar.classList.add('bg-transparent');

      const onScroll = () => {
        if (!isHomePage) return;
        if (window.scrollY > 50) {
          navbar.classList.add('bg-[#1C1917]/95', 'backdrop-blur-md', 'shadow-lg');
          navbar.classList.remove('bg-transparent');
        } else {
          navbar.classList.remove('bg-[#1C1917]/95', 'backdrop-blur-md', 'shadow-lg');
          navbar.classList.add('bg-transparent');
        }
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  }

  // Mobile menu
  const menuBtn = document.getElementById('mobile-menu');
  const drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    const closeEls = drawer.querySelectorAll('[data-close-drawer]');
    const open = () => {
      drawer.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
    };
    const close = () => {
      drawer.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    };

    menuBtn.addEventListener('click', open);
    closeEls.forEach((el) => el.addEventListener('click', close));
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) close();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }

  // Tab switcher (for recipe-detail.html)
  const tabsRoot = document.querySelector('[data-tabs]');
  if (tabsRoot) {
    const tabButtons = tabsRoot.querySelectorAll('[data-tab-button]');
    const tabPanels = tabsRoot.querySelectorAll('[data-tab-panel]');

    const activate = (id) => {
      tabButtons.forEach((b) => {
        const active = b.getAttribute('data-tab-button') === id;
        b.classList.toggle('text-orange-500', active);
        b.classList.toggle('border-orange-500', active);
        b.classList.toggle('bg-orange-500/10', active);
        b.classList.toggle('text-[#78716C]', !active);
        b.classList.toggle('border-transparent', !active);
      });
      tabPanels.forEach((p) => {
        p.classList.toggle('hidden', p.getAttribute('data-tab-panel') !== id);
      });
    };

    tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => activate(btn.getAttribute('data-tab-button')));
    });

    const initial = tabsRoot.querySelector('[data-tab-button].active') || tabButtons[0];
    if (initial) activate(initial.getAttribute('data-tab-button'));
  }
})();

