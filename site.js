const lightbox = document.querySelector('.lightbox');

if (typeof lightbox.showModal === 'function') {
  const photo = lightbox.querySelector('img');
  const title = lightbox.querySelector('h2');

  for (const meal of document.querySelectorAll('.meal')) {
    meal.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      photo.src = meal.href;
      photo.alt = meal.querySelector('img').alt;
      title.textContent = meal.querySelector('h3').textContent;
      lightbox.showModal();
    });
  }

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}
