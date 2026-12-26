// ==========================================================
// public/js/tour.js — Loads a single tour and handles booking
// ==========================================================

const params = new URLSearchParams(window.location.search);
const tourId = params.get('id');

function renderList(el, rawText) {
  el.innerHTML = '';
  String(rawText || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .forEach((line) => {
      const li = document.createElement('li');
      li.className = 'mb-1';
      li.textContent = line;
      el.appendChild(li);
    });
}

async function loadTour() {
  const errBox = document.getElementById('tourError');
  if (!tourId) {
    errBox.classList.remove('d-none');
    errBox.textContent = 'Missing tour ID in URL.';
    return;
  }

  const res = await fetch(`/api/tours/${encodeURIComponent(tourId)}`);
  const tour = await res.json();
  if (!res.ok) {
    errBox.classList.remove('d-none');
    errBox.textContent = tour.error || 'Tour not found.';
    return;
  }

  document.title = `${tour.title} — Paradise Tours`;
  document.getElementById('tourImage').src = tour.image_url || '/images/mushkpuri.jpg';
  document.getElementById('tourMeta').textContent = `${tour.destination} · ${tour.duration_label}`;
  document.getElementById('tourTitle').textContent = tour.title;
  document.getElementById('tourSummary').textContent = tour.summary;
  document.getElementById('tourPrice').textContent = `PKR ${Number(tour.price_per_person).toLocaleString('en-PK')} `;
  document.getElementById('tourPickups').textContent = tour.pickup_timings;

  renderList(document.getElementById('inclusionsList'), tour.inclusions);
  renderList(document.getElementById('exclusionsList'), tour.exclusions);

  const itineraryList = document.getElementById('itineraryList');
  itineraryList.innerHTML = '';
  (tour.itinerary_days || []).forEach((day) => {
    const item = document.createElement('div');
    item.className = 'border-bottom border-secondary border-opacity-25 pb-2';

    const title = document.createElement('div');
    title.className = 'fw-semibold small text-white';
    title.textContent = `${day.day_label}: ${day.title}`;

    const details = document.createElement('p');
    details.className = 'small text-secondary mb-0 mt-1';
    details.textContent = day.details;

    item.append(title, details);
    itineraryList.appendChild(item);
  });
}

document.getElementById('bookingForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const alertBox = document.getElementById('bookingAlert');
  const res = await fetch('/api/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      tour_id: Number(tourId),
      customer_name: document.getElementById('bookName').value,
      phone: document.getElementById('bookPhone').value,
      email: document.getElementById('bookEmail').value,
      travelers: Number(document.getElementById('bookTravelers').value),
      pickup_city: document.getElementById('bookPickup').value,
      notes: document.getElementById('bookNotes').value,
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    alertBox.className = 'alert alert-danger py-2 small';
    alertBox.textContent = data.error || 'Booking failed.';
    return;
  }

  alertBox.className = 'alert alert-success py-2 small';
  alertBox.textContent = `${data.message} Reference ID: ${data.booking_ref} (Estimated Total: PKR ${Number(data.estimated_total).toLocaleString('en-PK')})`;
  e.target.reset();
});

loadTour();
