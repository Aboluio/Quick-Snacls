// =============================================================================
// reviews.js — Reviews Carousel / Slider
// =============================================================================

const reviewsTrack = document.getElementById('reviewsTrack');

document.getElementById('reviewNext').addEventListener('click', () => {
  reviewsTrack.scrollBy({ left: 400, behavior: 'smooth' });
});

document.getElementById('reviewPrev').addEventListener('click', () => {
  reviewsTrack.scrollBy({ left: -400, behavior: 'smooth' });
});
