// =============================================================================
// theme.js — Dark / Light Mode Toggle
// =============================================================================

const html        = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const themeLabel  = document.getElementById('themeLabel');

let isDark = false;

themeToggle.addEventListener('click', () => {
  isDark = !isDark;

  html.setAttribute('data-theme', isDark ? 'dark' : 'light');
  themeIcon.className  = isDark ? 'fas fa-sun'  : 'fas fa-moon';
  themeLabel.textContent = isDark ? 'Light' : 'Dark';
});
