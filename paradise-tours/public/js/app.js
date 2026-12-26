// ==========================================================
// public/js/app.js — Loads tours, reviews, and handles forms
// Uses textContent everywhere to avoid XSS injection.
// ==========================================================

const toursGrid = document.getElementById('toursGrid');
const filterDestination = document.getElementById('filterDestination');
const filterPrice = document.getElementById('filterPrice');
const reviewsList = document.getElementById('reviewsList');
const reviewTourSelect = document.getElementById('reviewTour');

function formatPKR(amount) {
  return `PKR ${Number(amount).toLocaleString('en-PK')}`;
}

function showAlert(el, message, isSuccess) {
  el.className = `alert py-2 small ${isSuccess ? 'alert-success' : 'alert-danger'}`;
  el.textContent = message;
}

async function loadTours() {
  const params = new URLSearchParams();
  if (filterDestination.value !== 'All') params.set('destination', filterDestination.value);
  if (filterPrice.value) params.set('maxPrice', filterPrice.value);

  const res = await fetch(`/api/tours?${params.toString()}`);
  const data = await res.json();
  toursGrid.innerHTML = '';

  if (!data.tours || data.tours.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'text-secondary';
    empty.textContent = 'No tours match those filters.';
    toursGrid.appendChild(empty);
    return;
  }

  data.tours.forEach((tour) => {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-4';

    const card = document.createElement('div');
    card.className = 'dark-card dark-card-hover overflow-hidden h-100 d-flex flex-column';

    const img = document.createElement('img');
    img.src = tour.image_url || '/images/mushkpuri.jpg';
    img.alt = tour.title;
    img.className = 'tour-img';

    const body = document.createElement('div');
    body.className = 'p-4 d-flex flex-column flex-grow-1';

    const meta = document.createElement('p');
    meta.className = 'small text-secondary mb-1';
    meta.textContent = `${tour.destination} · ${tour.duration_label}`;

    const title = document.createElement('h3');
    title.className = 'h5 fw-bold text-white mb-2';
    title.textContent = tour.title;

    const summary = document.createElement('p');
    summary.className = 'small text-secondary flex-grow-1';
    summary.textContent = tour.summary;

    const footer = document.createElement('div');
    footer.className = 'd-flex justify-content-between align-items-center pt-3 border-top border-secondary border-opacity-25';

    const price = document.createElement('span');
    price.className = 'fw-bold price-text';
    price.textContent = formatPKR(tour.price_per_person);

    const link = document.createElement('a');
    link.href = `/tour.html?id=${encodeURIComponent(tour.id)}`;
    link.className = 'btn btn-outline-light btn-sm';
    link.textContent = 'View Itinerary';

    footer.append(price, link);
    body.append(meta, title, summary, footer);
    card.append(img, body);
    col.appendChild(card);
    toursGrid.appendChild(col);
  });

  if (reviewTourSelect.options.length === 0) {
    data.tours.forEach((tour) => {
      const opt = document.createElement('option');
      opt.value = tour.id;
      opt.textContent = tour.title;
      reviewTourSelect.appendChild(opt);
    });
  }
}

async function loadReviews() {
  const res = await fetch('/api/reviews');
  const data = await res.json();
  reviewsList.innerHTML = '';

  (data.reviews || []).forEach((rev) => {
    const card = document.createElement('div');
    card.className = 'dark-card p-3';

    const head = document.createElement('div');
    head.className = 'd-flex justify-content-between align-items-center mb-1';

    const name = document.createElement('strong');
    name.textContent = rev.customer_name;

    const stars = document.createElement('span');
    stars.className = 'small price-text';
    stars.textContent = `${'★'.repeat(rev.rating)}${'☆'.repeat(5 - rev.rating)}`;

    const tour = document.createElement('div');
    tour.className = 'small text-secondary mb-2';
    tour.textContent = rev.tour_title;

    const comment = document.createElement('p');
    comment.className = 'small mb-0';
    comment.textContent = rev.comment;

    head.append(name, stars);
    card.append(head, tour, comment);
    reviewsList.appendChild(card);
  });
}

filterDestination.addEventListener('change', loadTours);
filterPrice.addEventListener('change', loadTours);

document.getElementById('reviewForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const alertBox = document.getElementById('reviewAlert');
  const res = await fetch('/api/reviews', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      tour_id: Number(reviewTourSelect.value),
      customer_name: document.getElementById('reviewName').value,
      rating: Number(document.getElementById('reviewRating').value),
      comment: document.getElementById('reviewComment').value,
    }),
  });
  const data = await res.json();
  if (!res.ok) return showAlert(alertBox, data.error || 'Could not post review.', false);
  e.target.reset();
  showAlert(alertBox, 'Thank you! Your review has been posted.', true);
  loadReviews();
});

document.getElementById('inquiryForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const alertBox = document.getElementById('inquiryAlert');
  const res = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: document.getElementById('inqName').value,
      phone: document.getElementById('inqPhone').value,
      email: document.getElementById('inqEmail').value,
      message: document.getElementById('inqMessage').value,
    }),
  });
  const data = await res.json();
  if (!res.ok) return showAlert(alertBox, data.error || 'Could not send inquiry.', false);
  e.target.reset();
  showAlert(alertBox, data.message, true);
});

loadTours();
loadReviews();
