/* ══════════════════════════════════════
   SERTRA PORTAFOLIO — portafolio.js
══════════════════════════════════════ */

(function () {
    'use strict';

    // ── Sections in order ──
    const SECTIONS = [
        'finalizados',
        'independientes',
        'municipales',
        'construccion',
        'transporte',
        'arquitectura',
    ];

    const navItems   = document.querySelectorAll('.nav-item[data-section]');
    const sections   = document.querySelectorAll('.content-section[id]');
    const progressFill  = document.getElementById('progressFill');
    const progressLabel = document.getElementById('progressLabel');

    // ── Active nav on scroll ──
    const setActive = (id) => {
        navItems.forEach(el => {
            el.classList.toggle('active', el.dataset.section === id);
        });

        const idx = SECTIONS.indexOf(id);
        if (idx !== -1 && progressFill && progressLabel) {
            const pct = ((idx + 1) / SECTIONS.length) * 100;
            progressFill.style.width = pct + '%';
            progressLabel.textContent =
                String(idx + 1).padStart(2, '0') + ' / ' + String(SECTIONS.length).padStart(2, '0');
        }
    };

    // IntersectionObserver — update active section
    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActive(entry.target.id);
                }
            });
        },
        { rootMargin: '-30% 0px -60% 0px' }
    );

    sections.forEach(s => sectionObserver.observe(s));

    // ── Smooth scroll on sidebar nav click ──
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const id = item.dataset.section;
            const target = document.getElementById(id);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ── Scroll-reveal animation ──
    const revealTargets = document.querySelectorAll(
        '.section-header, .media-grid, .media-feature, .media-banner, ' +
        '.media-placeholder--service, .media-placeholder--banner, ' +
        '.project-list, .service-detail-grid, .fleet-grid, .arch-services, ' +
        '.blueprint-grid, .fleet-item, .project-item, .arch-service-item, .service-detail-item'
    );

    revealTargets.forEach((el, i) => {
        el.classList.add('reveal');
        // Stagger siblings within same parent
        const siblings = el.parentElement
            ? Array.from(el.parentElement.children).filter(c => c.classList.contains('reveal'))
            : [];
        const sibIdx = siblings.indexOf(el);
        if (sibIdx === 1) el.classList.add('reveal-delay-1');
        if (sibIdx === 2) el.classList.add('reveal-delay-2');
        if (sibIdx === 3) el.classList.add('reveal-delay-3');
    });

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    revealTargets.forEach(el => revealObserver.observe(el));

    // ── Mobile menu ──
    const mobileBtn    = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');

    if (mobileBtn && mobileDrawer) {
        mobileBtn.addEventListener('click', () => {
            const open = mobileDrawer.classList.toggle('open');
            mobileBtn.classList.toggle('open', open);
        });

        // Close on mobile nav link click
        mobileDrawer.querySelectorAll('.mobile-nav-item').forEach(link => {
            link.addEventListener('click', () => {
                mobileDrawer.classList.remove('open');
                mobileBtn.classList.remove('open');
            });
        });
    }

    // ── Initialize active state to first section ──
    setActive('finalizados');

})();
