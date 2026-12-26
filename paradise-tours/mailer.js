// ==========================================================
// mailer.js — Nodemailer Helper for Booking & Inquiry Emails
// Replace placeholders in your .env file:
//   OWNER_EMAIL=REPLACE_WITH_PARADISE_TOURS_EMAIL
//   SMTP_USER=REPLACE_WITH_PARADISE_TOURS_EMAIL
//   SMTP_PASS=REPLACE_WITH_GMAIL_APP_PASSWORD
// ==========================================================

require('dotenv').config();
const nodemailer = require('nodemailer');

// Helper to prevent HTML injection in email bodies
function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getTransporter() {
  const ownerEmail = process.env.OWNER_EMAIL || '';
  const user = process.env.SMTP_USER || '';
  const pass = process.env.SMTP_PASS || '';

  // Skip real sending if placeholder values are still in .env
  if (
    !ownerEmail ||
    !user ||
    !pass ||
    ownerEmail.includes('REPLACE_WITH_') ||
    user.includes('REPLACE_WITH_') ||
    pass.includes('REPLACE_WITH_')
  ) {
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: { user, pass },
  });
}

async function sendBookingNotification(booking, tourTitle) {
  const transporter = getTransporter();
  if (!transporter) {
    console.log('[Mailer] SMTP placeholders not replaced yet — skipping email.');
    return false;
  }

  await transporter.sendMail({
    from: `"Paradise Tours" <${process.env.SMTP_USER}>`,
    to: process.env.OWNER_EMAIL,
    replyTo: booking.email,
    subject: `New Booking [${booking.booking_ref}] — ${tourTitle}`,
    html: `
      <h2>New Booking Request: ${escapeHtml(booking.booking_ref)}</h2>
      <p><strong>Tour:</strong> ${escapeHtml(tourTitle)}</p>
      <p><strong>Name:</strong> ${escapeHtml(booking.customer_name)}</p>
      <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(booking.phone)}</p>
      <p><strong>Email:</strong> ${escapeHtml(booking.email)}</p>
      <p><strong>Travelers:</strong> ${booking.travelers}</p>
      <p><strong>Pickup City:</strong> ${escapeHtml(booking.pickup_city)}</p>
      <p><strong>Notes:</strong> ${escapeHtml(booking.notes || 'None')}</p>
    `,
  });

  return true;
}

async function sendInquiryNotification(inquiry) {
  const transporter = getTransporter();
  if (!transporter) {
    console.log('[Mailer] SMTP placeholders not replaced yet — skipping email.');
    return false;
  }

  await transporter.sendMail({
    from: `"Paradise Tours" <${process.env.SMTP_USER}>`,
    to: process.env.OWNER_EMAIL,
    replyTo: inquiry.email,
    subject: `New Inquiry from ${inquiry.name}`,
    html: `
      <h2>New Contact Inquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(inquiry.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(inquiry.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(inquiry.phone || 'Not provided')}</p>
      <p><strong>Message:</strong><br/>${escapeHtml(inquiry.message).replace(/\n/g, '<br/>')}</p>
    `,
  });

  return true;
}

module.exports = { sendBookingNotification, sendInquiryNotification };
