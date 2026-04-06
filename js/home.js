/**
 * HOME.JS — Process toggle, services tabs, testimonial slider
 */

'use strict';

// === Process Toggle (Comprar / Alugar) ===
function initProcessToggle() {
  const toggleBtns = document.querySelectorAll('.process-toggle-btn');
  if (!toggleBtns.length) return;

  const compradorContent = document.querySelector('[data-process="comprar"]');
  const locatarioContent = document.querySelector('[data-process="alugar"]');

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      toggleBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const target = btn.dataset.target;
      if (compradorContent && locatarioContent) {
        if (target === 'comprar') {
          compradorContent.style.display = '';
          locatarioContent.style.display = 'none';
        } else {
          compradorContent.style.display = 'none';
          locatarioContent.style.display = '';
        }
      }
    });
  });
}

// === Services Tabs ===
function initServicesTabs() {
  const items = document.querySelectorAll('.service-item');
  const imageWrap = document.querySelector('.services-image-wrap');
  const imageDesc = document.querySelector('.services-image-desc');

  if (!items.length) return;

  const serviceData = {
    comprar: {
      desc: 'Com sistema técnico de avaliação, temos ofertas com preços justos. Os imóveis anunciados passam por revisão dos documentos para maior segurança na transferência da propriedade.',
      img: 'images/servico-venda.jpg',
    },
    alugar: {
      desc: 'A AF Imóveis administra aluguéis com equipe especializada, departamento eficiente de cobrança, baixa inadimplência, assessoria jurídica e repasse ágil do aluguel.',
      img: 'images/servico-administracao.jpg',
    },
    administrar: {
      desc: 'Nossa equipe administra seu imóvel com profissionalismo: captação de inquilinos, contratos, cobranças, manutenção e repasse rápido. Você aproveita seu tempo enquanto cuidamos de tudo.',
      img: 'images/servico-captacao.jpg',
    },
  };

  items.forEach(item => {
    item.addEventListener('click', () => {
      items.forEach(i => {
        i.classList.remove('active');
        i.setAttribute('aria-pressed', 'false');
      });
      item.classList.add('active');
      item.setAttribute('aria-pressed', 'true');

      const key = item.dataset.service;
      const data = serviceData[key];
      if (!data) return;

      if (imageWrap) {
        imageWrap.classList.add('fade-out');
        setTimeout(() => {
          const placeholder = imageWrap.querySelector('.img-placeholder');
          if (placeholder) {
            placeholder.dataset.src = data.img;
            const img = new Image();
            img.onload = () => {
              placeholder.style.backgroundImage = `url(${data.img})`;
              placeholder.style.backgroundSize = 'cover';
              placeholder.style.backgroundPosition = 'center';
              placeholder.dataset.loaded = 'true';
            };
            img.src = data.img;
          }
          imageWrap.classList.remove('fade-out');
        }, 300);
      }

      if (imageDesc) {
        imageDesc.textContent = data.desc;
      }
    });
  });
}

// === Testimonial Slider ===
function initTestimonialSlider() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.querySelector('.testimonial-prev');
  const nextBtn = document.querySelector('.testimonial-next');

  if (!slides.length) return;

  let current = 0;

  function goTo(index) {
    slides[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
  }

  let autoInterval = setInterval(() => goTo(current + 1), 5000);

  function resetAuto() {
    clearInterval(autoInterval);
    autoInterval = setInterval(() => goTo(current + 1), 5000);
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); resetAuto(); });
}

// === FAQ Slideshow ===
function initFaqSlideshow() {
  const slides = document.querySelectorAll('.faq-slide');
  if (slides.length < 2) return;

  let current = 0;

  function nextSlide() {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }

  setInterval(nextSlide, 3000);
}

// === Init ===
document.addEventListener('DOMContentLoaded', () => {
  initProcessToggle();
  initServicesTabs();
  initTestimonialSlider();
  initFaqSlideshow();
});
