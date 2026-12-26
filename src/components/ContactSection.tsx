/**
 * Contact & Custom Inquiry section sending messages via POST /api/inquiries
 * alongside direct WhatsApp and social media links.
 */

import { useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, MapPin, Send } from 'lucide-react';
import { submitInquiry } from '../lib/api.ts';
import { isConfiguredUrl, SITE_CONFIG } from '../lib/config.ts';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setConfirmation(null);

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 8) {
      setError('Please write your question or custom trip details.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitInquiry({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        message: message.trim(),
      });
      setConfirmation(response.message);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to send inquiry right now.');
    } finally {
      setSubmitting(false);
    }
  }

  const socialItems = [
    { label: 'Instagram', url: SITE_CONFIG.instagramUrl },
    { label: 'Facebook', url: SITE_CONFIG.facebookUrl },
    { label: 'TikTok', url: SITE_CONFIG.tiktokUrl },
  ];

  return (
    <section id="contact" className="relative z-10 border-t border-white/[0.07] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contact info column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-[#f3f5f8] sm:text-3xl">
                Custom Trips &amp; Inquiries
              </h2>
              <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-[#9ca5b6]">
                Planning a university batch trip, family getaway, or private vehicle departure from Peshawar or Islamabad? Send us a message or reach us directly on WhatsApp.
              </p>

              <div className="mt-7 space-y-4">
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dark-surface dark-surface-interactive flex items-center gap-3.5 rounded-xl p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#6da343]/15 text-[#88c456]">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#919bad]">WhatsApp Booking &amp; Support</p>
                    <p className="num-clean text-sm font-semibold text-white">
                      {SITE_CONFIG.whatsappDisplay}
                    </p>
                  </div>
                </a>

                <div className="dark-surface flex items-center gap-3.5 rounded-xl p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-[#dce2ec]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#919bad]">Departure Cities</p>
                    <p className="text-sm font-medium text-[#eef1f5]">
                      Peshawar &amp; Islamabad
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social media links */}
            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <p className="text-xs font-medium text-[#8e98aa]">Follow Paradise Tours</p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {socialItems.map((item) =>
                  isConfiguredUrl(item.url) ? (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary-dark rounded-lg px-3.5 py-2 text-xs font-medium"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <a
                      key={item.label}
                      href={SITE_CONFIG.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Update VITE_${item.label.toUpperCase()}_URL in .env`}
                      className="btn-secondary-dark rounded-lg px-3.5 py-2 text-xs font-medium text-[#b5bece]"
                    >
                      {item.label}
                    </a>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* Inquiry form column */}
          <div className="lg:col-span-7">
            <div className="dark-surface rounded-2xl p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-white">
                Send an Inquiry
              </h3>
              <p className="mt-1 text-xs text-[#929caf]">
                Questions about dates, jeep charges, custom groups, or winter road access go straight to our team.
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                {error && (
                  <div className="rounded-lg border border-red-400/30 bg-red-950/40 px-3.5 py-2.5 text-xs text-red-200">
                    {error}
                  </div>
                )}
                {confirmation && (
                  <div className="flex items-start gap-2.5 rounded-lg border border-[#6da343]/40 bg-[#6da343]/12 px-3.5 py-3 text-xs text-[#d6e8c8]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#86c255]" />
                    <span>{confirmation}</span>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="inq-name" className="mb-1 block text-xs font-medium text-[#c2cad7]">
                      Your Name
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-lg border border-white/[0.12] bg-[#080b10] px-3.5 py-2.5 text-sm text-white placeholder-[#606a7c] outline-none transition-colors focus:border-white/35"
                    />
                  </div>
                  <div>
                    <label htmlFor="inq-phone" className="mb-1 block text-xs font-medium text-[#c2cad7]">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="03XX-XXXXXXX"
                      className="w-full rounded-lg border border-white/[0.12] bg-[#080b10] px-3.5 py-2.5 text-sm text-white placeholder-[#606a7c] outline-none transition-colors focus:border-white/35"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="inq-email" className="mb-1 block text-xs font-medium text-[#c2cad7]">
                    Email Address
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-white/[0.12] bg-[#080b10] px-3.5 py-2.5 text-sm text-white placeholder-[#606a7c] outline-none transition-colors focus:border-white/35"
                  />
                </div>

                <div>
                  <label htmlFor="inq-message" className="mb-1 block text-xs font-medium text-[#c2cad7]">
                    Message / Custom Trip Details
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us your destination, preferred travel month, group size, and pickup city..."
                    className="w-full resize-none rounded-lg border border-white/[0.12] bg-[#080b10] px-3.5 py-2.5 text-sm text-white placeholder-[#606a7c] outline-none transition-colors focus:border-white/35"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary-light inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Sending...' : 'Send Inquiry'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
