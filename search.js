// =============================================================================
// search.js — Site-wide Search (Desktop + Mobile)
// =============================================================================

// ── Search Data ───────────────────────────────────────────────────────────────
const searchData = [
  // Recipes
  { name: 'Avocado Toast',        type: 'Recipe',   section: '#recipes',    img: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=100&q=60', faIcon: 'fa-utensils',      color: '#d46b2f' },
  { name: 'Tropical Fruit Smoothie', type: 'Recipe', section: '#recipes',   img: 'https://images.unsplash.com/photo-1502741224143-90386d7f8c82?w=100&q=60', faIcon: 'fa-blender',       color: '#d46b2f' },
  { name: 'Oats Energy Balls',    type: 'Recipe',   section: '#recipes',    img: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=100&q=60', faIcon: 'fa-cookie-bite',   color: '#d46b2f' },
  { name: 'Banana Pancakes',      type: 'Recipe',   section: '#recipes',    img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=100&q=60', faIcon: 'fa-fire-burner',   color: '#d46b2f' },
  { name: 'Yogurt Parfait',       type: 'Recipe',   section: '#recipes',    img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=100&q=60', faIcon: 'fa-bowl-food',     color: '#d46b2f' },

  // Categories
  { name: 'Healthy Snacks',   type: 'Category', section: '#categories', icon: '🥗', faIcon: 'fa-seedling',       color: '#5a8c3f' },
  { name: 'Snacks for Kids',  type: 'Category', section: '#categories', icon: '🍎', faIcon: 'fa-child-reaching', color: '#5a8c3f' },
  { name: 'Easy on Stomach',  type: 'Category', section: '#categories', icon: '🫙', faIcon: 'fa-heart-pulse',    color: '#5a8c3f' },
  { name: 'Smoothies',        type: 'Category', section: '#categories', icon: '🥤', faIcon: 'fa-blender',        color: '#5a8c3f' },

  // Stores
  { name: 'Fresh Fruits Market', type: 'Store', section: '#stores', icon: '🍊', faIcon: 'fa-store',         color: '#e8b84b' },
  { name: 'Organic Store',       type: 'Store', section: '#stores', icon: '🌾', faIcon: 'fa-leaf',          color: '#e8b84b' },
  { name: 'Healthy Mart',        type: 'Store', section: '#stores', icon: '🛒', faIcon: 'fa-cart-shopping', color: '#e8b84b' },

  // Pages
  { name: 'Gallery',  type: 'Page', section: '#gallery',  icon: '🖼️', faIcon: 'fa-images',   color: '#7b5ea7' },
  { name: 'Reviews',  type: 'Page', section: '#reviews',  icon: '⭐',  faIcon: 'fa-star',     color: '#7b5ea7' },
  { name: 'Contact',  type: 'Page', section: '#contact',  icon: '📬', faIcon: 'fa-envelope', color: '#7b5ea7' },
];

// ── DOM References ────────────────────────────────────────────────────────────
const searchToggleBtn = document.getElementById('searchToggleBtn');
const searchBox       = document.getElementById('searchBox');
const searchInput     = document.getElementById('searchInput');
const searchResults   = document.getElementById('searchResults');
const searchIcon      = document.getElementById('searchIcon');

let searchOpen = false;

// ── Highlight Matching Text ───────────────────────────────────────────────────
function highlight(text, query) {
  const idx = text.toLowerCase().indexOf(query);
  if (idx === -1) return text;

  return (
    text.slice(0, idx) +
    `<mark style="background:rgba(212,107,47,0.2);color:var(--accent);border-radius:3px;padding:0 2px">` +
      text.slice(idx, idx + query.length) +
    `</mark>` +
    text.slice(idx + query.length)
  );
}

// ── Render Search Results ─────────────────────────────────────────────────────
function renderResults(query) {
  if (!query.trim()) {
    searchResults.classList.remove('show');
    return;
  }

  const q       = query.toLowerCase();
  const matches = searchData.filter(d => d.name.toLowerCase().includes(q));

  if (matches.length === 0) {
    searchResults.innerHTML = `
      <div class="search-results-inner">
        <div class="search-no-results">
          <i class="fas fa-search-minus"></i>
          No results for "<strong>${query}</strong>"
        </div>
      </div>`;
  } else {
    searchResults.innerHTML =
      `<div class="search-results-header" style="padding:10px 32px;max-width:1280px;margin:0 auto;">
         Results (${matches.length}) — press Enter or click to navigate
       </div>
       <div class="search-results-inner">` +
      matches
        .map(
          d => `
          <a class="search-result-item" href="${d.section}">
            <div class="sri-media">
              ${
                d.img
                  ? `<img class="search-result-img" src="${d.img}" alt="${d.name}"/>`
                  : `<div class="search-result-icon">${d.icon}</div>`
              }
              <span class="sri-type-badge" style="background:${d.color}">
                <i class="fas ${d.faIcon}"></i>
              </span>
            </div>
            <div class="sri-text">
              <div class="search-result-name">${highlight(d.name, q)}</div>
              <div class="search-result-type">
                <i class="fas ${d.faIcon}" style="color:${d.color};margin-right:5px;font-size:.7rem"></i>
                ${d.type}
              </div>
            </div>
            <i class="fas fa-arrow-right sri-arrow"></i>
          </a>`
        )
        .join('') +
      `</div>`;

    // Click handler for each result
    searchResults.querySelectorAll('.search-result-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(item.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
        closeSearch();
      });
    });
  }

  searchResults.classList.add('show');
}

// ── Open / Close Search ───────────────────────────────────────────────────────
function closeSearch() {
  searchOpen = false;
  searchBox.classList.remove('open');
  searchIcon.className = 'fas fa-search';
  searchResults.classList.remove('show');
  searchInput.value = '';
}

searchToggleBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  searchOpen = !searchOpen;
  searchBox.classList.toggle('open', searchOpen);

  if (searchOpen) {
    searchIcon.className = 'fas fa-times';
    setTimeout(() => searchInput.focus(), 300);
  } else {
    closeSearch();
  }
});

// ── Input Listeners ───────────────────────────────────────────────────────────
searchInput.addEventListener('input', () => renderResults(searchInput.value));

searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeSearch();
  if (e.key === 'Enter') {
    const first = searchResults.querySelector('.search-result-item');
    if (first) first.click();
  }
});

// Close when clicking outside search area
document.addEventListener('click', (e) => {
  if (!document.getElementById('navSearchWrap').contains(e.target)) {
    closeSearch();
  }
});

// ── Mobile Search ─────────────────────────────────────────────────────────────
const mobileSearchInput = document.getElementById('mobileSearchInput');

if (mobileSearchInput) {
  mobileSearchInput.addEventListener('input', () => {
    const q     = mobileSearchInput.value.toLowerCase().trim();
    const match = searchData.find(d => d.name.toLowerCase().includes(q));

    if (q && match) {
      document.getElementById('mobileMenu').classList.remove('open');
      setTimeout(() => {
        const target = document.querySelector(match.section);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }, 200);
    }
  });
}
