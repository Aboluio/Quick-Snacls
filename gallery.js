// =============================================================================
// gallery.js — Gallery Filter, Image Rendering & Lightbox
// =============================================================================

// ── Gallery Image Data ────────────────────────────────────────────────────────
const galleryData = {
  all: [
    'assests/snaks img1.jpg',
    'assests/event img2.jpg',
    'assests/smoothie img1.jpg',
    'assests/meal img2.jpg',
    'assests/smoothies img2.jpg',
    'assests/meal img1.jpg',
    'assests/snacks img2.jpg',
    'assests/event img1.jpg',

  ],
  fruits: [
    'assests/snaks img1.jpg',
    'assests/snacks img2.jpg',
    'assests/snacks img3.jpg',
    'assests/snacks img4.jpg',
    'assests/avacado toast 2.png',
    'assests/snacks img.jpg',
    'assests/snacks img1.jpg',
    'assests/snacks img8.jpg',
  ],
  bowls: [
    'assests/smoothie img1.jpg',
    'assests/smoothies img2.jpg',
    'assests/smoothies img 3.jpg',
    'assests/smoothies img4.jpg',
    'assests/smoothies img 5.jpg',
    'assests/smoothies img6.jpg',
    'assests/smoothies img 7.jpg',
    'assests/smoothies img 8.png',

  ],
  drinks: [
    'assests/meal img1.jpg',
    'assests/meal img2.jpg',
    'assests/meals img3.jpg',
    'assests/meal img4.jpg',
    'assests/meals img5.jpg',
    'assests/meals img6.jpg',
    'assests/meals img7.jpg',
    'assests/meals img8.jpg',
  ],
  prep: [
    'assests/event img1.jpg',
    'assests/event img2.jpg',
    'assests/event img3.jpg',
    'assests/event img4.jpg',
    'assests/event img5.jpg',
    'assests/event img6.jpg',
    'assests/event img7.jpg',
    'assests/event img8.jpg',
  ],
};

// ── Build Card HTML ───────────────────────────────────────────────────────────
function buildCards(images, category) {
  return images
    .slice(0, 12)
    .map(
      src =>
        '<div class="gallery-col">' +
        '<div class="gallery-card" onclick="openLightbox(this)">' +
        '<img src="' + src + '" alt="' + category + '" loading="lazy" />' +
        '<div class="gallery-overlay"><i class="fas fa-expand-alt"></i></div>' +
        '</div>' +
        '</div>'
    )
    .join('');
}

// ── Render Images ─────────────────────────────────────────────────────────────
function renderImages(category) {
  var galleryContainer = document.getElementById('galleryContainer');
  if (!galleryContainer) return;
  var images = galleryData[category] || galleryData['all'];
  galleryContainer.innerHTML = buildCards(images, category);
}

// ── Set Active Filter Button ──────────────────────────────────────────────────
function setActiveButton(filter) {
  document.querySelectorAll('.filter-btn').forEach(function (btn) {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
}

// ── Attach Filter Button Events ───────────────────────────────────────────────
function attachFilterEvents() {
  // Clone nodes to remove any stale listeners
  document.querySelectorAll('.filter-btn').forEach(function (btn) {
    var fresh = btn.cloneNode(true);
    btn.parentNode.replaceChild(fresh, btn);
  });

  document.querySelectorAll('.filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = this.dataset.filter;
      setActiveButton(filter);
      renderImages(filter);
    });
  });
}

// ── Lightbox ──────────────────────────────────────────────────────────────────
function openLightbox(el) {
  var img = el.querySelector('img');
  if (!img) return;
  var lightboxImg = document.getElementById('lightboxImg');
  var lightbox = document.getElementById('lightbox');
  if (!lightboxImg || !lightbox) return;
  lightboxImg.src = img.src;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  var lightbox = document.getElementById('lightbox');
  if (!lightbox) return;
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeLightbox();
});

// ── Init ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  attachFilterEvents();
  setActiveButton('all');
  renderImages('all');
});
