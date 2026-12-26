/**
 * Nodemailer email helper for Paradise Tours.
 *
 * Replace placeholders in .env:
 *   OWNER_EMAIL=REPLACE_WITH_PARADISE_TOURS_EMAIL
 *   SMTP_HOST=smtp.gmail.com
 *   SMTP_PORT=587
 *   SMTP_USER=REPLACE_WITH_PARADISE_TOURS_EMAIL
 *   SMTP_PASS=REPLACE_WITH_GMAIL_APP_PASSWORD
 *
 * If SMTP credentials are not configured yet, emails are skipped safely so
 * bookings and inquiries still save and return confirmation IDs.
 */

import nodemailer from 'nodemailer';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getMailConfig() {
  const ownerEmail = process.env.OWNER_EMAIL || '';
  const host = process.env.SMTP_HOST || '';
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER || '';
  const pass = process.env.SMTP_PASS || '';

  const configured =
    Boolean(ownerEmail && host && user && pass) &&
    !ownerEmail.includes('REPLACE_WITH_') &&
    !user.includes('REPLACE_WITH_') &&
    !pass.includes('REPLACE_WITH_');

  return { ownerEmail, host, port, user, pass, configured };
}

function createTransporter(config: ReturnType<typeof getMailConfig>) {
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });
}

export async function sendBookingEmail(details: {
  booking_ref: string;
  tour_title: string;
  customer_name: string;
  phone: string;
  email: string;
  travelers: number;
  pickup_city: string;
  estimated_total: number;
  notes: string;
}): Promise<{ sent: boolean }> {
  const config = getMailConfig();
  if (!config.configured) {
    return { sent: false };
  }

  try {
    const transporter = createTransporter(config);
    const subject = `New Booking Request [${details.booking_ref}] — ${details.tour_title}`;

    const text = [
      `New booking request received on Paradise Tours:`,
      `Reference ID: ${details.booking_ref}`,
      `Tour: ${details.tour_title}`,
      `Name: ${details.customer_name}`,
      `Phone: ${details.phone}`,
      `Email: ${details.email}`,
      `Travelers: ${details.travelers}`,
      `Pickup City: ${details.pickup_city}`,
      `Estimated Total: PKR ${details.estimated_total.toLocaleString('en-PK')}`,
      `Notes: ${details.notes || 'None'}`,
    ].join('\n');

    const html = `
      <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111;">
        <h2 style="margin-bottom: 12px;">New Booking Request — ${escapeHtml(details.booking_ref)}</h2>
        <p><strong>Tour:</strong> ${escapeHtml(details.tour_title)}</p>
        <p><strong>Customer Name:</strong> ${escapeHtml(details.customer_name)}</p>
        <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(details.phone)}</p>
        <p><strong>Email:</strong> ${escapeHtml(details.email)}</p>
        <p><strong>Travelers:</strong> ${details.travelers}</p>
        <p><strong>Pickup City:</strong> ${escapeHtml(details.pickup_city)}</p>
        <p><strong>Estimated Total:</strong> PKR ${details.estimated_total.toLocaleString('en-PK')}</p>
        <p><strong>Notes:</strong> ${escapeHtml(details.notes || 'None')}</p>
      </div>
    `;

    await transporter.sendMail({
      from: `"Paradise Tours Website" <${config.user}>`,
      to: config.ownerEmail,
      replyTo: details.email,
      subject,
      text,
      html,
    });

    return { sent: true };
  } catch (error) {
    console.error('Booking email failed to send:', error);
    return { sent: false };
  }
}

export async function sendInquiryEmail(details: {
  inquiry_id: number;
  name: string;
  email: string;
  phone: string;
  message: string;
}): Promise<{ sent: boolean }> {
  const config = getMailConfig();
  if (!config.configured) {
    return { sent: false };
  }

  try {
    const transporter = createTransporter(config);
    const subject = `New Inquiry #${details.inquiry_id} from ${details.name}`;

    const text = [
      `New inquiry received on Paradise Tours:`,
      `Name: ${details.name}`,
      `Email: ${details.email}`,
      `Phone: ${details.phone || 'Not provided'}`,
      `Message: ${details.message}`,
    ].join('\n');

    const html = `
      <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111;">
        <h2 style="margin-bottom: 12px;">New Custom Inquiry #${details.inquiry_id}</h2>
        <p><strong>Name:</strong> ${escapeHtml(details.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(details.email)}</p>
        <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(details.phone || 'Not provided')}</p>
        <p><strong>Message:</strong><br/>${escapeHtml(details.message).replace(/\n/g, '<br/>')}</p>
      </div>
    `;

    await transporter.sendMail({
      from: `"Paradise Tours Website" <${config.user}>`,
      to: config.ownerEmail,
      replyTo: details.email,
      subject,
      text,
      html,
    });

    return { sent: true };
  } catch (error) {
    console.error('Inquiry email failed to send:', error);
    return { sent: false };
  }
}
