/**
 * CONTATO.JS — Validação do formulário, fallback WhatsApp
 */

'use strict';

const WA_LINK = 'https://wa.me/5595981045679';

function initContatoForm() {
  const form = document.querySelector('#contact-form');
  const successMsg = document.querySelector('.form-success');

  if (!form) return;

  function showError(input, msg) {
    input.classList.add('error');
    if (!input.parentElement.querySelector('.form-error-text')) {
      const err = document.createElement('span');
      err.className = 'form-error-text';
      err.textContent = msg;
      input.parentElement.appendChild(err);
    }
  }

  function clearError(input) {
    input.classList.remove('error');
    const err = input.parentElement.querySelector('.form-error-text');
    if (err) err.remove();
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validateForm() {
    let valid = true;
    const nome = form.querySelector('#nome');
    const email = form.querySelector('#email');
    const mensagem = form.querySelector('#mensagem');

    [nome, email, mensagem].forEach(el => { if (el) clearError(el); });

    if (nome && !nome.value.trim()) {
      showError(nome, 'Por favor, informe seu nome.');
      valid = false;
    }

    if (email) {
      if (!email.value.trim()) {
        showError(email, 'Por favor, informe seu e-mail.');
        valid = false;
      } else if (!isValidEmail(email.value.trim())) {
        showError(email, 'Por favor, informe um e-mail válido.');
        valid = false;
      }
    }

    if (mensagem && !mensagem.value.trim()) {
      showError(mensagem, 'Por favor, escreva uma mensagem.');
      valid = false;
    }

    return valid;
  }

  form.querySelectorAll('.form-input, .form-textarea').forEach(input => {
    input.addEventListener('input', () => clearError(input));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const submitBtn = form.querySelector('.form-submit-btn');
    if (submitBtn) {
      submitBtn.textContent = 'Enviando…';
      submitBtn.disabled = true;
    }

    // Build WhatsApp fallback message
    const nome = form.querySelector('#nome')?.value.trim() || '';
    const interesse = form.querySelector('input[name="interesse"]:checked')?.value || 'informações';
    const mensagem = form.querySelector('#mensagem')?.value.trim() || '';
    const waText = encodeURIComponent(
      `Olá! Me chamo ${nome} e vim pelo site.\nInteresse: ${interesse}\n${mensagem}`
    );

    setTimeout(() => {
      form.style.display = 'none';
      if (successMsg) {
        successMsg.classList.add('visible');
        // Open WhatsApp after showing success
        setTimeout(() => {
          window.open(`${WA_LINK}?text=${waText}`, '_blank');
        }, 800);
      }
    }, 1000);
  });
}

document.addEventListener('DOMContentLoaded', initContatoForm);
