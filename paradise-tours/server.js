// ==========================================================
// server.js — Paradise Tours Express Backend
// Plain, readable Node.js + Express + PostgreSQL (pg) server.
// ==========================================================

require('dotenv').config();
const express = require('express');
const path = require('path');
const db = require('./db');
const { sendBookingNotification, sendInquiryNotification } = require('./mailer');

const app = express();
const PORT = Number(process.env.PORT || 3000);

// Middleware to read JSON request bodies and serve the public folder
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Helper to validate simple email format
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

// ----------------------------------------------------------
// 1. GET /api/tours?destination=&maxPrice=
// ----------------------------------------------------------
app.get('/api/tours', async (req, res) => {
  try {
    const conditions = [];
    const values = [];

    if (req.query.destination && req.query.destination !== 'All') {
      values.push(`%${req.query.destination.trim()}%`);
      conditions.push(`destination ILIKE $${values.length}`);
    }

    if (req.query.maxPrice) {
      const maxPrice = Number(req.query.maxPrice);
      if (Number.isFinite(maxPrice) && maxPrice > 0) {
        values.push(maxPrice);
        conditions.push(`price_per_person <= $${values.length}`);
      }
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const sql = `SELECT * FROM tours ${whereClause} ORDER BY id ASC`;
    const result = await db.query(sql, values);

    res.json({ tours: result.rows });
  } catch (error) {
    console.error('Error loading tours:', error);
    res.status(500).json({ error: 'Database error while loading tours.' });
  }
});

// ----------------------------------------------------------
// 2. GET /api/tours/:id  (returns tour + itinerary_days + reviews)
// ----------------------------------------------------------
app.get('/api/tours/:id', async (req, res) => {
  try {
    const tourId = Number(req.params.id);
    if (!Number.isInteger(tourId) || tourId <= 0) {
      return res.status(400).json({ error: 'Invalid tour ID.' });
    }

    const tourResult = await db.query('SELECT * FROM tours WHERE id = $1', [tourId]);
    if (tourResult.rows.length === 0) {
      return res.status(404).json({ error: 'Tour not found.' });
    }

    const itineraryResult = await db.query(
      'SELECT * FROM itinerary_days WHERE tour_id = $1 ORDER BY day_number ASC',
      [tourId]
    );

    const reviewsResult = await db.query(
      'SELECT * FROM reviews WHERE tour_id = $1 ORDER BY created_at DESC',
      [tourId]
    );

    res.json({
      ...tourResult.rows[0],
      itinerary_days: itineraryResult.rows,
      reviews: reviewsResult.rows,
    });
  } catch (error) {
    console.error('Error loading tour detail:', error);
    res.status(500).json({ error: 'Database error while loading tour details.' });
  }
});

// ----------------------------------------------------------
// 3. GET /api/reviews  (loads all reviews with tour title)
// ----------------------------------------------------------
app.get('/api/reviews', async (_req, res) => {
  try {
    const result = await db.query(
      `SELECT r.id, r.tour_id, t.title AS tour_title, r.customer_name, r.rating, r.comment, r.created_at
       FROM reviews r
       JOIN tours t ON r.tour_id = t.id
       ORDER BY r.created_at DESC`
    );
    res.json({ reviews: result.rows });
  } catch (error) {
    console.error('Error loading reviews:', error);
    res.status(500).json({ error: 'Database error while loading reviews.' });
  }
});

// ----------------------------------------------------------
// 4. POST /api/bookings  (validates, inserts, emails owner)
// ----------------------------------------------------------
app.post('/api/bookings', async (req, res) => {
  try {
    const tour_id = Number(req.body.tour_id);
    const customer_name = String(req.body.customer_name || '').trim();
    const phone = String(req.body.phone || '').trim();
    const email = String(req.body.email || '').trim();
    const travelers = Number(req.body.travelers);
    const pickup_city = String(req.body.pickup_city || '').trim();
    const notes = String(req.body.notes || '').trim();

    if (!Number.isInteger(tour_id) || tour_id <= 0) {
      return res.status(400).json({ error: 'Please select a valid tour.' });
    }
    if (customer_name.length < 2 || phone.length < 7 || !isValidEmail(email)) {
      return res.status(400).json({ error: 'Please enter a valid name, phone number, and email.' });
    }
    if (!Number.isInteger(travelers) || travelers < 1 || travelers > 40) {
      return res.status(400).json({ error: 'Travelers must be between 1 and 40.' });
    }

    const tourCheck = await db.query('SELECT id, title, price_per_person FROM tours WHERE id = $1', [tour_id]);
    if (tourCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Tour not found.' });
    }

    const bookingRef = `PT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const insertResult = await db.query(
      `INSERT INTO bookings (booking_ref, tour_id, customer_name, phone, email, travelers, pickup_city, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [bookingRef, tour_id, customer_name, phone, email, travelers, pickup_city, notes]
    );

    const booking = insertResult.rows[0];
    const tour = tourCheck.rows[0];
    const emailSent = await sendBookingNotification(booking, tour.title);

    res.status(201).json({
      success: true,
      booking_ref: booking.booking_ref,
      estimated_total: tour.price_per_person * travelers,
      email_sent: emailSent,
      message: 'Booking request saved! Our team will contact you soon.',
    });
  } catch (error) {
    console.error('Error creating booking:', error);
    res.status(500).json({ error: 'Could not save booking request.' });
  }
});

// ----------------------------------------------------------
// 5. POST /api/reviews  (validates and inserts new review)
// ----------------------------------------------------------
app.post('/api/reviews', async (req, res) => {
  try {
    const tour_id = Number(req.body.tour_id);
    const customer_name = String(req.body.customer_name || '').trim();
    const rating = Number(req.body.rating);
    const comment = String(req.body.comment || '').trim();

    if (!Number.isInteger(tour_id) || customer_name.length < 2 || comment.length < 5) {
      return res.status(400).json({ error: 'Please complete all review fields.' });
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5.' });
    }

    const result = await db.query(
      `INSERT INTO reviews (tour_id, customer_name, rating, comment)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [tour_id, customer_name, rating, comment]
    );

    res.status(201).json({ success: true, review: result.rows[0] });
  } catch (error) {
    console.error('Error saving review:', error);
    res.status(500).json({ error: 'Could not save review.' });
  }
});

// ----------------------------------------------------------
// 6. POST /api/inquiries  (saves inquiry & emails owner)
// ----------------------------------------------------------
app.post('/api/inquiries', async (req, res) => {
  try {
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim();
    const phone = String(req.body.phone || '').trim();
    const message = String(req.body.message || '').trim();

    if (name.length < 2 || !isValidEmail(email) || message.length < 5) {
      return res.status(400).json({ error: 'Please fill in your name, valid email, and message.' });
    }

    const result = await db.query(
      `INSERT INTO inquiries (name, email, phone, message)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name, email, phone, message]
    );

    const emailSent = await sendInquiryNotification(result.rows[0]);

    res.status(201).json({
      success: true,
      email_sent: emailSent,
      message: 'Inquiry received! We will get back to you shortly.',
    });
  } catch (error) {
    console.error('Error saving inquiry:', error);
    res.status(500).json({ error: 'Could not send inquiry.' });
  }
});

// Only start a local port when running outside Vercel (e.g. VS Code)
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Paradise Tours running at http://localhost:${PORT}`);
  });
}

// Required by Vercel serverless Express runtime
module.exports = app;
