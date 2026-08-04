/**
 * Brew Haven — shared site behaviour.
 * Loaded on every page. Page-specific extras (hero 3D scene, shader canvas)
 * live inline at the bottom of their own page.
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    initNavScroll();
    initMobileMenu();
    initMagneticButtons();
    initDataNavElements();
    initReveal();
    initForms();
    initGalleryFilter();
    initLightbox();
    initReservationDateMin();
  });

  /* ------------------------------------------------------------------ */
  /* Navbar background on scroll                                        */
  /* ------------------------------------------------------------------ */
  function initNavScroll() {
    const nav = document.getElementById('top-nav');
    if (!nav) return;
    const toggle = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
    toggle();
    window.addEventListener('scroll', toggle, { passive: true });
  }

  /* ------------------------------------------------------------------ */
  /* Mobile fullscreen menu                                              */
  /* ------------------------------------------------------------------ */
  function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-toggle');
    const menu = document.getElementById('mobile-menu');
    const icon = document.getElementById('hamburger-icon');
    if (!btn || !menu) return;

    const close = () => {
      menu.classList.remove('is-open');
      icon && icon.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };
    const open = () => {
      menu.classList.add('is-open');
      icon && icon.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };

    btn.addEventListener('click', () => {
      menu.classList.contains('is-open') ? close() : open();
    });
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }

  /* ------------------------------------------------------------------ */
  /* Magnetic hover effect for primary buttons                           */
  /* ------------------------------------------------------------------ */
  function initMagneticButtons() {
    const btns = document.querySelectorAll('.magnetic-btn');
    btns.forEach((btn) => {
      const inner = btn.querySelector('.magnetic-btn-inner, .btn-text');
      if (!inner) return;
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        inner.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        inner.style.transform = 'translate(0px, 0px)';
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Generic click-to-navigate for elements marked data-nav="page.html"  */
  /* (used on <button> CTAs that should behave like links)               */
  /* ------------------------------------------------------------------ */
  function initDataNavElements() {
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', () => {
        window.location.href = el.getAttribute('data-nav');
      });
    });
    // data-scroll-to="#id" -> smooth scroll within the page
    document.querySelectorAll('[data-scroll-to]').forEach((el) => {
      el.addEventListener('click', (e) => {
        const target = document.querySelector(el.getAttribute('data-scroll-to'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Reveal-on-scroll for elements with class "reveal"                   */
  /* ------------------------------------------------------------------ */
  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    items.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------ */
  /* Forms: client-side validation + friendly "submitted" state          */
  /* No backend is wired up — this simulates a submission so the UI is   */
  /* fully demonstrable. Swap handleFormSubmit's body for a real fetch() */
  /* to your API/booking service when one is available.                 */
  /* ------------------------------------------------------------------ */
  function initForms() {
    document.querySelectorAll('form.js-form').forEach((form) => {
      form.addEventListener('submit', handleFormSubmit);
      const submitBtn = form.querySelector('[type="submit"], .js-form-submit');
      if (submitBtn && submitBtn.tagName === 'BUTTON' && submitBtn.type !== 'submit') {
        submitBtn.addEventListener('click', (e) => handleFormSubmit(e, form));
      }
    });
  }

  function handleFormSubmit(e, formArg) {
    e.preventDefault();
    const form = formArg || e.target.closest('form');
    if (!form) return;

    let valid = true;
    form.querySelectorAll('[required]').forEach((field) => {
      const wrapper = field.closest('.form-field') || field.parentElement;
      const filled = field.type === 'checkbox' ? field.checked : field.value.trim() !== '';
      if (!filled) {
        valid = false;
        wrapper && wrapper.classList.add('field-invalid');
      } else {
        wrapper && wrapper.classList.remove('field-invalid');
      }
    });

    if (!valid) {
      const firstInvalid = form.querySelector('.field-invalid input, .field-invalid select, .field-invalid textarea');
      firstInvalid && firstInvalid.focus();
      return;
    }

    let successBox = form.querySelector('.form-success');
    if (!successBox) {
      successBox = document.createElement('div');
      successBox.className = 'form-success';
      successBox.innerHTML =
        '<span class="material-symbols-outlined" style="font-variation-settings:\'FILL\' 1;">check_circle</span>' +
        '<span>' + (form.getAttribute('data-success-message') || 'Thank you — we\u2019ve received your request and will be in touch shortly.') + '</span>';
      form.prepend(successBox);
    }
    successBox.classList.add('is-visible');
    form.classList.add('is-submitted');
    successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Demo only: log the payload so it's easy to see this is wired up.
    const data = Object.fromEntries(new FormData(form).entries());
    console.log('[Brew Haven] form submitted:', form.id || form.className, data);
  }

  /* ------------------------------------------------------------------ */
  /* Gallery category filter                                             */
  /* ------------------------------------------------------------------ */
  function initGalleryFilter() {
    const buttons = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.masonry-item');
    if (!buttons.length || !items.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.setAttribute('aria-pressed', 'false'));
        btn.setAttribute('aria-pressed', 'true');
        const filter = btn.getAttribute('data-filter');
        items.forEach((item) => {
          const match = filter === 'all' || item.getAttribute('data-category') === filter;
          item.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Lightbox for gallery images                                         */
  /* ------------------------------------------------------------------ */
  function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;
    const img = document.getElementById('lightbox-img');
    const closeBtn = document.getElementById('lightbox-close');

    document.querySelectorAll('.masonry-item img').forEach((thumb) => {
      thumb.style.cursor = 'zoom-in';
      thumb.addEventListener('click', () => {
        img.src = thumb.src;
        img.alt = thumb.alt || '';
        lightbox.classList.add('is-open');
      });
    });

    const close = () => lightbox.classList.remove('is-open');
    closeBtn && closeBtn.addEventListener('click', close);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }

  /* ------------------------------------------------------------------ */
  /* Reservation date input: no booking in the past                      */
  /* ------------------------------------------------------------------ */
  function initReservationDateMin() {
    const today = new Date().toISOString().split('T')[0];
    document.querySelectorAll('input[type="date"]').forEach((input) => {
      input.min = today;
    });
  }
})();
