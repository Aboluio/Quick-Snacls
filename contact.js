// =============================================================================
// contact.js — Contact Form Validation & Submission
// =============================================================================

/**
 * Handles contact form submission with validation.
 * @param {Event} event - The form submit event.
 */
function result(event) {
  event.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const last    = document.getElementById('last').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Validate required fields
  if (!name || !last || !email || !message) {
    showFormAlert('Please fill in all required fields.', 'error');
    return;
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showFormAlert('Please enter a valid email address.', 'error');
    return;
  }

  // Success state
  const btn = document.querySelector('.btn-submit');
  if (btn) {
    const original = btn.innerHTML;
    btn.innerHTML  = '<i class="fas fa-check me-2"></i>Message Sent!';
    btn.style.background = 'var(--accent2)';
    btn.disabled = true;

    // Reset form fields
    document.getElementById('name').value    = '';
    document.getElementById('last').value    = '';
    document.getElementById('email').value   = '';
    document.getElementById('message').value = '';

    // Restore button after 3 seconds
    setTimeout(() => {
      btn.innerHTML  = original;
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  }
}

/**
 * Shows a temporary inline alert below the form button.
 * @param {string} msg   - Message text.
 * @param {'error'|'success'} type - Alert type.
 */
function showFormAlert(msg, type) {
  let alertEl = document.getElementById('formAlert');
  if (!alertEl) {
    alertEl = document.createElement('p');
    alertEl.id = 'formAlert';
    alertEl.style.cssText = 'font-size:.88rem;margin-top:10px;font-weight:500;';
    const btn = document.querySelector('.btn-submit');
    if (btn && btn.parentNode) btn.parentNode.appendChild(alertEl);
  }
  alertEl.textContent  = msg;
  alertEl.style.color  = type === 'error' ? 'var(--accent)' : 'var(--accent2)';
  clearTimeout(alertEl._timer);
  alertEl._timer = setTimeout(() => { alertEl.textContent = ''; }, 4000);
}

// =============================================================================
// openMap — Opens Google Maps directions for a given store query
// =============================================================================
function openMap(query) {
  const url = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
  window.open(url, '_blank', 'noopener,noreferrer');
}
