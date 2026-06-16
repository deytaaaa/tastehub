(() => {
  const searchInput = document.getElementById('home-search') || document.getElementById('recipes-search');
  if (!searchInput) return;

  const normalize = (s) => (s || '').toString().toLowerCase().trim();

  const getCards = () => {
    // homepage cards use .recipe-card with data-title
    const cards = document.querySelectorAll('.recipe-card');
    return Array.from(cards);
  };

  const filter = () => {
    const q = normalize(searchInput.value);
    const cards = getCards();
    if (!cards.length) return;

    cards.forEach((a) => {
      const title = normalize(a.getAttribute('data-title'));
      const category = normalize(a.getAttribute('data-category'));
      const matches = !q || title.includes(q) || category.includes(q);
      a.classList.toggle('hidden', !matches);
    });
  };

  searchInput.addEventListener('input', filter);
  filter();
})();

