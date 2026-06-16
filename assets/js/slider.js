(() => {
  const viewport = document.getElementById('testimonial-viewport');
  const track = document.getElementById('testimonial-track');
  const dots = Array.from(document.querySelectorAll('.dot[data-index]'));
  if (!viewport || !track || dots.length === 0) return;

  const getCount = () => dots.length;

  let index = 0;
  const width = () => viewport.clientWidth || 1;

  const render = () => {
    track.style.transform = `translateX(${-index * width()}px)`;

    dots.forEach((d) => {
      const i = Number(d.getAttribute('data-index'));
      const active = i === index;
      d.classList.toggle('bg-orange-500', active);
      d.classList.toggle('bg-white/30', !active);
      d.classList.toggle('border-orange-500', active);
    });
  };

  dots.forEach((d) => {
    d.className = 'h-2.5 w-2.5 rounded-full border border-white/30 bg-white/30 transition-all';
    const i = Number(d.getAttribute('data-index'));
    if (i === index) d.classList.add('bg-orange-500');

    d.addEventListener('click', () => {
      index = i;
      render();
    });
  });

  const next = () => {
    index = (index + 1) % getCount();
    render();
  };

  render();
  let timer = setInterval(next, 4000);

  window.addEventListener('resize', () => {
    render();
  });
})();

