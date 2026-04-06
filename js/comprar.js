/**
 * COMPRAR.JS — Filtros dos cards de venda
 */

'use strict';

function initComprarFilters() {
  const cards = document.querySelectorAll('.property-card[data-type]');
  const searchInput = document.querySelector('#comprar-search');
  const typeSelect = document.querySelector('#filter-type');
  const priceSelect = document.querySelector('#filter-price');
  const clearBtn = document.querySelector('.filter-clear-btn');
  const chips = document.querySelectorAll('.filter-chip');
  const resultCount = document.querySelector('.listings-results-count strong');
  const noResultsMsg = document.querySelector('.no-results-msg');

  if (!cards.length) return;

  let activeChip = 'all';

  function applyFilters() {
    const searchVal = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const typeVal = typeSelect ? typeSelect.value.toLowerCase() : '';
    const priceVal = priceSelect ? priceSelect.value : '';

    let [priceMin, priceMax] = [0, Infinity];
    if (priceVal === '0-500000') { priceMin = 0; priceMax = 500000; }
    else if (priceVal === '500000-1000000') { priceMin = 500000; priceMax = 1000000; }
    else if (priceVal === '1000000+') { priceMin = 1000000; priceMax = Infinity; }

    let visibleCount = 0;

    cards.forEach(card => {
      const type = (card.dataset.type || '').toLowerCase();
      const price = parseInt(card.dataset.price || '0', 10);
      const name = (card.dataset.name || '').toLowerCase();
      const bairro = (card.dataset.bairro || '').toLowerCase();

      const chipMatch = activeChip === 'all' || type === activeChip.toLowerCase();
      const typeMatch = !typeVal || type === typeVal;
      const priceMatch = price >= priceMin && price <= priceMax;
      const searchMatch = !searchVal || name.includes(searchVal) || bairro.includes(searchVal);

      if (chipMatch && typeMatch && priceMatch && searchMatch) {
        card.classList.remove('listing-hidden');
        visibleCount++;
      } else {
        card.classList.add('listing-hidden');
      }
    });

    if (resultCount) resultCount.textContent = visibleCount;
    if (noResultsMsg) {
      noResultsMsg.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeChip = chip.dataset.filter || 'all';
      if (typeSelect) typeSelect.value = activeChip === 'all' ? '' : activeChip;
      applyFilters();
    });
  });

  [searchInput, typeSelect, priceSelect].forEach(el => {
    if (el) el.addEventListener('input', applyFilters);
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (typeSelect) typeSelect.value = '';
      if (priceSelect) priceSelect.value = '';
      activeChip = 'all';
      chips.forEach(c => c.classList.remove('active'));
      chips[0]?.classList.add('active');
      applyFilters();
    });
  }

  applyFilters();
}

document.addEventListener('DOMContentLoaded', initComprarFilters);
