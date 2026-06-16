(() => {
  const pills = document.querySelectorAll('.filter-pill');
  if (!pills.length) return;

  const cards = Array.from(document.querySelectorAll('.recipe-card'));

  const apply = (value) => {
    pills.forEach((p) => {
      const active = p.getAttribute('data-filter') === value;
      p.classList.toggle('active', active);
      p.classList.toggle('bg-orange-500', active);
      p.classList.toggle('text-white', active);
    });

    cards.forEach((card) => {
      const cat = card.getAttribute('data-category') || '';
      const show = value === 'All' || cat === value || cat.toLowerCase() === String(value).toLowerCase();
      card.classList.toggle('hidden', !show);
    });
  };

  pills.forEach((p) => {
    p.addEventListener('click', () => {
      apply(p.getAttribute('data-filter'));
    });
  });

  const active = document.querySelector('.filter-pill[data-filter="All"]');
  if (active) {
    apply('All');
  }
})();

