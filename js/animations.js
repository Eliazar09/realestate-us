/**
 * ANIMATIONS.JS — Intersection Observer, word reveal, counters
 */

'use strict';

// === Word Reveal ===
function initWordReveal() {
  document.querySelectorAll('.word-reveal').forEach(el => {
    const originalText = el.textContent.trim();
    const words = originalText.split(/\s+/);

    el.innerHTML = words
      .map(w => `<span>${w}</span>`)
      .join(' ');

    el.querySelectorAll('span').forEach((span, i) => {
      span.style.animationDelay = `${i * 60}ms`;
    });
  });
}

// === Scroll Reveal ===
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  // Observe all reveal elements
  document.querySelectorAll('.reveal-on-scroll').forEach((el, i) => {
    // Stagger children of same parent
    const siblings = el.parentElement
      ? Array.from(el.parentElement.querySelectorAll(':scope > .reveal-on-scroll'))
      : [];
    const siblingIndex = siblings.indexOf(el);
    if (siblingIndex > 0) {
      const delay = parseFloat(getComputedStyle(el).transitionDelay) || 0;
      if (!el.style.transitionDelay) {
        el.style.transitionDelay = `${siblingIndex * 80}ms`;
      }
    }
    observer.observe(el);
  });
}

// === Counter Animation ===
function animateCounter(el) {
  const rawTarget = el.dataset.target || '0';
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';
  const target = parseFloat(rawTarget);
  const duration = 1600;
  const start = performance.now();
  const isDecimal = rawTarget.includes('.');
  const decimals = isDecimal ? (rawTarget.split('.')[1] || '').length : 0;

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeOutCubic(progress);
    const current = eased * target;

    el.textContent = prefix + current.toFixed(decimals) + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = prefix + target.toFixed(decimals) + suffix;
    }
  }

  requestAnimationFrame(update);
}

function initCounters() {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  document.querySelectorAll('[data-counter]').forEach(el => {
    counterObserver.observe(el);
  });
}

// === Hero Word Reveal on load ===
function initHeroReveal() {
  // Hero word reveal starts immediately on page load
  const heroTitle = document.querySelector('.hero-title .word-reveal');
  if (!heroTitle) return;
  // Already set up by initWordReveal, animation starts via CSS animationDelay
}

// === Init ===
document.addEventListener('DOMContentLoaded', () => {
  initWordReveal();
  initScrollReveal();
  initCounters();
});
