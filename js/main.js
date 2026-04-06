/**
 * MAIN.JS — Global initialization, smooth scroll, lazy images
 */

'use strict';

// === Lenis Smooth Scroll ===
let lenis;

function initSmoothScroll() {
  // Load Lenis via dynamic import
  try {
    lenis = new window.Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.5,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  } catch (e) {
    // Lenis not loaded, use native scroll
    console.info('Lenis not available, using native scroll.');
  }
}

// === Image Lazy Load ===
function initImageLazyLoad() {
  document.querySelectorAll('.img-placeholder[data-src]').forEach(el => {
    const img = new Image();
    img.onload = () => {
      el.style.backgroundImage = `url(${el.dataset.src})`;
      el.style.backgroundSize = 'cover';
      el.style.backgroundPosition = 'center';
      el.dataset.loaded = 'true';
    };
    img.onerror = () => {
      // Image not found — keep placeholder
    };
    img.src = el.dataset.src;
  });
}

// === Active nav link ===
function setActiveNavLink() {
  const page = document.body.dataset.page;
  if (!page) return;

  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;

    const linkPage = href.replace('.html', '').replace('/', '').replace('index', 'home');
    const currentPage = page === 'home' ? 'home' : page;

    if (linkPage === currentPage || (currentPage === 'home' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// === Smooth anchor scroll ===
function initAnchorScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();

      if (lenis) {
        lenis.scrollTo(target, { offset: -88 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// === Page enter animation ===
function initPageEnter() {
  document.body.classList.add('page-enter');
}

// === Init ===
document.addEventListener('DOMContentLoaded', () => {
  initPageEnter();
  initSmoothScroll();
  initImageLazyLoad();
  setActiveNavLink();
  initAnchorScroll();
});
