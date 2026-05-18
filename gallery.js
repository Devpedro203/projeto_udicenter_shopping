
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.gallery-card');

  if (!cards.length) return;

  let currentIndex = 0;

  function updateGallery(index) {
    cards.forEach(card => {
      card.classList.remove('active-card');
    });

    cards[index].classList.add('active-card');
  }

  setInterval(() => {
    currentIndex = (currentIndex + 1) % cards.length;
    updateGallery(currentIndex);
  }, 3500);
});
