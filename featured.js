
(() => {
  // Edit this list to match your uploaded filenames exactly.
  const photos = [
    { file: 'Fox Cub EWT.jpg', title: 'Fox Cub' },
    { file: 'Puffin Insta-9.jpg', title: 'Puffin Portrait' },
    { file: 'Kingfisher Insta-5.jpg', title: 'Kingfisher Portrait' },
    { file: 'Red Deer Insta-1-2.jpg', title: 'Red Deer Rut' },
    { file: 'Leopard Hunt-1.jpg', title: 'Leopard Hunt' },
    { file: 'Moody Safari Insta-1.jpg', title: 'Young Zebra' },
    { file: 'Moody Safari Insta-5.jpg', title: 'Baboon' },
  ];

  const root = document.getElementById('featured');
  if (!root) return;

  const stage = root.querySelector('.featured-stage');
  const controls = root.querySelector('.featured-controls');
  const caption = root.querySelector('.featured-caption');
  const pause = root.querySelector('[data-featured-pause]');

  const slides = [];
  let current = 0, timer;
  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function show(index) {
    current = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.img.classList.toggle('is-current', i === current);
      slide.img.setAttribute('aria-hidden', String(i !== current));
    });

    caption.textContent = slides[current].title;
  }

  function restart() {
    clearInterval(timer);
    pause.textContent = paused ? 'Play' : 'Pause';

    if (!paused && slides.length > 1)
      timer = setInterval(() => show(current + 1), 5000);
  }

  root.querySelector('[data-featured-prev]').addEventListener('click', () => {
    show(current - 1);
    restart();
  });

  root.querySelector('[data-featured-next]').addEventListener('click', () => {
    show(current + 1);
    restart();
  });

  pause.addEventListener('click', () => {
    paused = !paused;
    restart();
  });

  Promise.all(photos.map(photo => new Promise(resolve => {
    const img = new Image();
    img.alt = photo.title;

    img.onload = () => resolve({ img, title: photo.title });

    img.onerror = () => {
      console.warn('Featured photo missing:', photo.file);
      resolve(null);
    };

    img.src = 'Featured%20Photos/' + encodeURIComponent(photo.file);

  }))).then(results => {
    slides.push(...results.filter(Boolean));

    if (!slides.length) return;

    slides.forEach(slide => stage.append(slide.img));

    root.hidden = false;
    controls.hidden = slides.length < 2;

    show(0);
    restart();
  });
})();
