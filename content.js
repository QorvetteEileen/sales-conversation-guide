/* =========================================================================
   APP.JS
   Renders the page from Sections/Content, then wires up all interactivity:
   sidebar + mobile nav, print, scroll-to-top, active-link highlighting,
   scroll-in animations, and the "view prompts, examples, and tools"
   expandable behavior for each of the seven numbered steps.
   ========================================================================= */

(function () {

  // Wait for DOMContentLoaded so the deferred Lucide icon script has
  // finished loading before we call lucide.createIcons().
  document.addEventListener('DOMContentLoaded', init);

  function init() {

  // ---------------------------------------------------------------
  // 1. RENDER PAGE CONTENT
  // ---------------------------------------------------------------
  document.getElementById('hero-slot').outerHTML = Sections.hero();
  document.getElementById('body-sections-slot').innerHTML = Sections.bodySections();
  document.getElementById('footer-slot').outerHTML = Sections.footer();

  // ---------------------------------------------------------------
  // 2. COLLAPSE EACH NUMBERED STEP INTO SUMMARY + EXPANDABLE DETAIL
  //    Keeps the guide scannable at a glance; full prompts/examples/tools
  //    stay one click away instead of always taking up space.
  // ---------------------------------------------------------------
  Object.keys(CONTENT.streamlinedSteps).forEach(function (id) {
    const section = document.getElementById(id);
    if (!section || section.children.length < 2) return;

    const originalContent = Array.from(section.children).slice(1);
    const summaryLine = document.createElement('p');
    summaryLine.className = 'step-summary';
    summaryLine.textContent = CONTENT.streamlinedSteps[id];

    const details = document.createElement('details');
    details.className = 'step-details';
    const trigger = document.createElement('summary');
    trigger.textContent = 'View prompts, examples, and tools';
    const detailBody = document.createElement('div');
    detailBody.className = 'step-detail-body';

    originalContent.forEach(function (node) { detailBody.appendChild(node); });
    details.appendChild(trigger);
    details.appendChild(detailBody);
    section.appendChild(summaryLine);
    section.appendChild(details);
  });

  // Guard Lucide icon initialization (first pass, before nav is built)
  if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
    lucide.createIcons();
  }

  // ---------------------------------------------------------------
  // 3. BUILD SIDEBAR + MOBILE NAV FROM CONTENT.navSections
  // ---------------------------------------------------------------
  const sidebarNav = document.getElementById('sidebar-nav-m3n4');
  const mobileNavLinks = document.getElementById('mobile-nav-links-i9j0');

  function buildNavLink(section, isMobile) {
    const a = document.createElement('a');
    a.href = '#' + section.id;
    a.className = 'nav-link flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate cursor-pointer' + (isMobile ? ' min-h-[44px]' : '');
    a.dataset.section = section.id;
    a.innerHTML = '<i data-lucide="' + section.icon + '" class="w-4 h-4 flex-shrink-0"></i><span>' + section.label + '</span>';
    a.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.getElementById(section.id);
      if (target) {
        const offset = 72;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
      if (isMobile) {
        document.getElementById('mobile-menu-e5f6').classList.add('hidden');
      }
    });
    return a;
  }

  CONTENT.navSections.forEach(function (section) {
    sidebarNav.appendChild(buildNavLink(section, false));
    mobileNavLinks.appendChild(buildNavLink(section, true));
  });

  // Re-render Lucide for dynamically added icons
  if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
    lucide.createIcons();
  }

  // ---------------------------------------------------------------
  // 4. MOBILE MENU TOGGLE
  // ---------------------------------------------------------------
  document.getElementById('mobile-menu-btn-x1a2').addEventListener('click', function () {
    document.getElementById('mobile-menu-e5f6').classList.remove('hidden');
  });
  document.getElementById('mobile-menu-close-g7h8').addEventListener('click', function () {
    document.getElementById('mobile-menu-e5f6').classList.add('hidden');
  });

  // ---------------------------------------------------------------
  // 5. PRINT / DOWNLOAD PDF BUTTON
  // ---------------------------------------------------------------
  document.getElementById('print-btn-c3d4').addEventListener('click', function () {
    window.print();
  });

  // ---------------------------------------------------------------
  // 6. SCROLL TO TOP
  // ---------------------------------------------------------------
  const scrollTopBtn = document.getElementById('scroll-top-btn-z9y8');
  scrollTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', function () {
    if (window.pageYOffset > 600) {
      scrollTopBtn.style.opacity = '1';
      scrollTopBtn.style.pointerEvents = 'auto';
    } else {
      scrollTopBtn.style.opacity = '0';
      scrollTopBtn.style.pointerEvents = 'none';
    }
  });

  // ---------------------------------------------------------------
  // 7. ACTIVE NAV HIGHLIGHTING WHILE SCROLLING
  // ---------------------------------------------------------------
  function updateActiveNav() {
    const scrollPos = window.pageYOffset + 120;
    let activeId = CONTENT.navSections[0].id;

    for (let i = CONTENT.navSections.length - 1; i >= 0; i--) {
      const el = document.getElementById(CONTENT.navSections[i].id);
      if (el && el.offsetTop <= scrollPos) {
        activeId = CONTENT.navSections[i].id;
        break;
      }
    }

    document.querySelectorAll('.nav-link').forEach(function (link) {
      link.classList.toggle('active', link.dataset.section === activeId);
    });
  }

  window.addEventListener('scroll', updateActiveNav);
  updateActiveNav();

  // ---------------------------------------------------------------
  // 8. SCROLL-IN ANIMATIONS (IntersectionObserver)
  // ---------------------------------------------------------------
  const animatedSections = document.querySelectorAll('.section-animate');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    animatedSections.forEach(function (section) { observer.observe(section); });
  } else {
    animatedSections.forEach(function (section) { section.classList.add('visible'); });
  }
  } // end init()
})();
