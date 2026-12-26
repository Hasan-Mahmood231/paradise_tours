/**
 * Paradise Tours — Express Full-Stack Server Entry Point.
 *
 * Serves REST API routes under /api/* and mounts Vite in development
 * or serves the built dist/ bundle in production on port 3000.
 */

import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import {
  createBooking,
  createInquiry,
  createReview,
  getAllReviews,
  getTourByIdOrSlug,
  getTours,
} from './server/dataStore.ts';
import { sendBookingEmail, sendInquiryEmail } from './server/mailer.ts';

dotenv.config();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim().slice(0, maxLength);
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT || 3000);
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '100kb' }));

  /* =====================================================================
   * 1. GET /api/tours
   * Supports optional ?destination= and ?maxPrice= query filters.
   * ===================================================================== */
  app.get('/api/tours', (req: Request, res: Response) => {
    try {
      const destination = typeof req.query.destination === 'string' ? req.query.destination : undefined;
      const rawMaxPrice = typeof req.query.maxPrice === 'string' ? Number(req.query.maxPrice) : undefined;
      const maxPrice = rawMaxPrice && Number.isFinite(rawMaxPrice) && rawMaxPrice > 0 ? rawMaxPrice : undefined;

      const tours = getTours({ destination, maxPrice });
      res.json({ tours });
    } catch (error) {
      console.error('Error fetching tours:', error);
      res.status(500).json({ error: 'Unable to load tours right now.' });
    }
  });

  /* =====================================================================
   * 2. GET /api/tours/:id
   * Accepts numeric ID or slug. Returns tour + itinerary_days + reviews.
   * ===================================================================== */
  app.get('/api/tours/:id', (req: Request, res: Response) => {
    try {
      const idParam = sanitizeText(req.params.id, 100);
      if (!idParam) {
        res.status(400).json({ error: 'Tour ID or slug is required.' });
        return;
      }

      const tour = getTourByIdOrSlug(idParam);
      if (!tour) {
        res.status(404).json({ error: 'Tour package not found.' });
        return;
      }

      res.json(tour);
    } catch (error) {
      console.error('Error fetching tour detail:', error);
      res.status(500).json({ error: 'Unable to load tour details right now.' });
    }
  });

  /* =====================================================================
   * 3. GET /api/reviews
   * Returns all saved traveler reviews joined with tour title.
   * ===================================================================== */
  app.get('/api/reviews', (_req: Request, res: Response) => {
    try {
      const reviews = getAllReviews();
      res.json({ reviews });
    } catch (error) {
      console.error('Error fetching reviews:', error);
      res.status(500).json({ error: 'Unable to load reviews right now.' });
    }
  });

  /* =====================================================================
   * 4. POST /api/bookings
   * Validates input, saves booking, sends owner email via Nodemailer,
   * and returns a Booking Reference ID.
   * ===================================================================== */
  app.post('/api/bookings', async (req: Request, res: Response) => {
    try {
      const tour_id = Number(req.body?.tour_id);
      const customer_name = sanitizeText(req.body?.customer_name, 100);
      const phone = sanitizeText(req.body?.phone, 30);
      const email = sanitizeText(req.body?.email, 120);
      const travelers = Number(req.body?.travelers);
      const pickup_city = sanitizeText(req.body?.pickup_city, 40);
      const notes = sanitizeText(req.body?.notes, 600);

      if (!Number.isInteger(tour_id) || tour_id <= 0) {
        res.status(400).json({ error: 'Please select a valid tour package.' });
        return;
      }
      if (customer_name.length < 2) {
        res.status(400).json({ error: 'Please enter your full name.' });
        return;
      }
      if (phone.length < 7) {
        res.status(400).json({ error: 'Please enter a valid phone or WhatsApp number.' });
        return;
      }
      if (!EMAIL_PATTERN.test(email)) {
        res.status(400).json({ error: 'Please enter a valid email address.' });
        return;
      }
      if (!Number.isInteger(travelers) || travelers < 1 || travelers > 40) {
        res.status(400).json({ error: 'Number of travelers must be between 1 and 40.' });
        return;
      }
      if (!['Peshawar', 'Islamabad', 'Custom'].includes(pickup_city)) {
        res.status(400).json({ error: 'Please choose a valid pickup city.' });
        return;
      }

      const result = createBooking({
        tour_id,
        customer_name,
        phone,
        email,
        travelers,
        pickup_city,
        notes,
      });

      if (!result) {
        res.status(404).json({ error: 'Selected tour package was not found.' });
        return;
      }

      const mailResult = await sendBookingEmail({
        booking_ref: result.booking.booking_ref,
        tour_title: result.tour.title,
        customer_name: result.booking.customer_name,
        phone: result.booking.phone,
        email: result.booking.email,
        travelers: result.booking.travelers,
        pickup_city: result.booking.pickup_city,
        estimated_total: result.booking.estimated_total,
        notes: result.booking.notes,
      });

      res.status(201).json({
        success: true,
        booking_ref: result.booking.booking_ref,
        estimated_total: result.booking.estimated_total,
        email_sent: mailResult.sent,
        message: mailResult.sent
          ? 'Booking request saved and emailed to Paradise Tours. Our team will confirm your seats shortly.'
          : 'Booking request saved. Save your reference ID or message us on WhatsApp (0328-5764570) for quick confirmation.',
        booking: {
          id: result.booking.id,
          booking_ref: result.booking.booking_ref,
          tour_id: result.booking.tour_id,
          tour_title: result.tour.title,
          customer_name: result.booking.customer_name,
          travelers: result.booking.travelers,
          pickup_city: result.booking.pickup_city,
          estimated_total: result.booking.estimated_total,
          created_at: result.booking.created_at,
        },
      });
    } catch (error) {
      console.error('Error creating booking:', error);
      res.status(500).json({ error: 'Could not save your booking request. Please try again.' });
    }
  });

  /* =====================================================================
   * 5. POST /api/reviews
   * Validates input and saves a new customer review.
   * ===================================================================== */
  app.post('/api/reviews', (req: Request, res: Response) => {
    try {
      const tour_id = Number(req.body?.tour_id);
      const customer_name = sanitizeText(req.body?.customer_name, 80);
      const rating = Number(req.body?.rating);
      const comment = sanitizeText(req.body?.comment, 800);

      if (!Number.isInteger(tour_id) || tour_id <= 0) {
        res.status(400).json({ error: 'Please select the tour you joined.' });
        return;
      }
      if (customer_name.length < 2) {
        res.status(400).json({ error: 'Please enter your name.' });
        return;
      }
      if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        res.status(400).json({ error: 'Rating must be between 1 and 5 stars.' });
        return;
      }
      if (comment.length < 8) {
        res.status(400).json({ error: 'Please write a short review (at least 8 characters).' });
        return;
      }

      const review = createReview({ tour_id, customer_name, rating, comment });
      if (!review) {
        res.status(404).json({ error: 'Selected tour package was not found.' });
        return;
      }

      res.status(201).json({ success: true, review });
    } catch (error) {
      console.error('Error saving review:', error);
      res.status(500).json({ error: 'Could not submit your review. Please try again.' });
    }
  });

  /* =====================================================================
   * 6. POST /api/inquiries
   * Validates input, saves inquiry, and emails owner via Nodemailer.
   * ===================================================================== */
  app.post('/api/inquiries', async (req: Request, res: Response) => {
    try {
      const name = sanitizeText(req.body?.name, 100);
      const email = sanitizeText(req.body?.email, 120);
      const phone = sanitizeText(req.body?.phone, 30);
      const message = sanitizeText(req.body?.message, 1200);

      if (name.length < 2) {
        res.status(400).json({ error: 'Please enter your name.' });
        return;
      }
      if (!EMAIL_PATTERN.test(email)) {
        res.status(400).json({ error: 'Please enter a valid email address.' });
        return;
      }
      if (message.length < 8) {
        res.status(400).json({ error: 'Please include your question or custom trip details.' });
        return;
      }

      const inquiry = createInquiry({ name, email, phone, message });
      const mailResult = await sendInquiryEmail({
        inquiry_id: inquiry.id,
        name: inquiry.name,
        email: inquiry.email,
        phone: inquiry.phone,
        message: inquiry.message,
      });

      res.status(201).json({
        success: true,
        inquiry_id: inquiry.id,
        email_sent: mailResult.sent,
        message: mailResult.sent
          ? 'Inquiry sent to Paradise Tours. We will reply shortly.'
          : 'Inquiry received and saved. You can also reach us directly on WhatsApp at 0328-5764570.',
      });
    } catch (error) {
      console.error('Error saving inquiry:', error);
      res.status(500).json({ error: 'Could not send your inquiry. Please try again.' });
    }
  });

  /* =====================================================================
   * Static & Vite Middleware Setup
   * ===================================================================== */
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (req: Request, res: Response) => {
        if (req.path.startsWith('/api/')) {
          res.status(404).json({ error: 'API route not found.' });
          return;
        }
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Paradise Tours server running on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
