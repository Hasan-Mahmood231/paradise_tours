/**
 * Standout Private & Custom Trips section allowing families, friend groups,
 * university batches, and corporate teams to customize and request a private quote.
 */

import { useState, type FormEvent } from 'react';
import {
  CalendarClock,
  CarFront,
  CheckCircle2,
  MapPinned,
  MessageCircle,
  Send,
  Users,
} from 'lucide-react';
import { submitInquiry } from '../lib/api.ts';
import { SITE_CONFIG } from '../lib/config.ts';

const PRIVATE_BENEFITS = [
  {
    title: 'Your Own Private Vehicle',
    detail: 'Dedicated AC car, Hiace, or coaster exclusively for your group — no strangers, no rushing.',
    icon: CarFront,
  },
  {
    title: 'Choose Any Date & Pickup',
    detail: 'Depart any weekday or weekend with flexible pickup points in Peshawar or Islamabad.',
    icon: CalendarClock,
  },
  {
    title: 'Custom Route & Hotel Tier',
    detail: 'Pick your exact stops across Kalam, Naran, Shogran, Babusar Top, Mushkpuri, or Nathia Gali.',
    icon: MapPinned,
  },
  {
    title: 'Built for Any Group Size',
    detail: 'Tailored packages for couples, families, university batches, and corporate retreats.',
    icon: Users,
  },
];

const DESTINATIONS = [
  'Kalam Valley & Mahodand Lake',
  'Naran, Babusar Top & Shogran',
  'Mushkpuri Top Day Hike',
  'Nathia Gali & Ayubia',
  'Custom Northern Pakistan Route',
];

const GROUP_SIZES = ['2–4 Travelers', '5–10 Travelers', '11–20 Travelers', '20+ Group / Batch'];

export function PrivateTripSection() {
  const [destination, setDestination] = useState(DESTINATIONS[0]);
  const [groupSize, setGroupSize] = useState(GROUP_SIZES[1]);
  const [pickupCity, setPickupCity] = useState('Islamabad');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<string | null>(null);

  const whatsappPrefillUrl = (() => {
    const base = SITE_CONFIG.whatsappUrl.startsWith('http')
      ? SITE_CONFIG.whatsappUrl
      : 'https://wa.me/923285764570';
    const text = encodeURIComponent(
      `Assalam o Alaikum Paradise Tours, I want a PRIVATE TRIP quote:\nDestination: ${destination}\nGroup Size: ${groupSize}\nPickup: ${pickupCity}${notes.trim() ? `\nDetails: ${notes.trim()}` : ''}`,
    );
    return base.includes('?') ? `${base}&text=${text}` : `${base}?text=${text}`;
  })();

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

    setSubmitting(true);
    try {
      const composedMessage = [
        'PRIVATE TRIP REQUEST',
        `Destination: ${destination}`,
        `Group Size: ${groupSize}`,
        `Pickup City: ${pickupCity}`,
        notes.trim() ? `Dates / Notes: ${notes.trim()}` : 'Dates / Notes: Flexible',
      ].join('\n');

      const response = await submitInquiry({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        message: composedMessage,
      });

      setConfirmation(response.message);
      setName('');
      setPhone('');
      setEmail('');
      setNotes('');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to send private trip request.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="private-trips"
      className="relative z-10 border-t border-white/[0.08] py-12 sm:py-18 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Elevated centerpiece showcase container */}
        <div
          className="relative overflow-hidden rounded-2xl border border-white/[0.14] p-5 sm:rounded-3xl sm:p-9 lg:p-12"
          style={{
            background:
              'radial-gradient(ellipse 75% 65% at 15% 10%, rgba(255,255,255,0.08) 0%, rgba(14,19,28,0.96) 52%, rgba(8,11,17,0.99) 100%)',
            boxShadow:
              '0 0 36px rgba(255,255,255,0.065), 0 22px 54px rgba(0,0,0,0.68)',
          }}
        >
          {/* Subtle small blurred white accent line inside showcase */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 right-16 h-[2px] w-44 rotate-[-14deg] rounded-full bg-white/40 blur-[3px]"
          />

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left value proposition column */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.06em] text-[#e8be4e]">
                Private &amp; Custom Trips
              </p>
              <h2 className="font-display mt-2.5 text-balance text-[26px] font-semibold leading-[1.15] tracking-tight text-white sm:text-[38px]">
                Your group, your dates, your route.
              </h2>
              <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-[#adb6c5]">
                Skip fixed group schedules and travel exclusively with your own family, friends, or university batch. We handle the vehicle, hotels, meals, local guide, and timing around you.
              </p>

              {/* Clean 2x2 benefits grid */}
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {PRIVATE_BENEFITS.map((benefit) => {
                  const Icon = benefit.icon;
                  return (
                    <div
                      key={benefit.title}
                      className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4"
                    >
                      <Icon className="h-5 w-5 text-[#f5d376]" strokeWidth={1.85} />
                      <h3 className="font-display mt-2.5 text-[15px] font-semibold text-white">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#9ca5b6]">
                        {benefit.detail}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
                <a
                  href={whatsappPrefillUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-dark inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-[#86c255]" />
                  Plan via WhatsApp ({SITE_CONFIG.whatsappDisplay})
                </a>
              </div>
            </div>

            {/* Right interactive Private Trip Planner form */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/[0.12] bg-[#0a0e15]/95 p-5 soft-white-shadow sm:p-7">
                <h3 className="font-display text-xl font-semibold text-white">
                  Request a Private Trip Quote
                </h3>
                <p className="mt-1 text-xs text-[#929caf]">
                  Pick your route and group size below — we reply quickly with a custom PKR quote.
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

                  <div>
                    <label htmlFor="priv-dest" className="mb-1 block text-xs font-medium text-[#c5cddb]">
                      Preferred Destination
                    </label>
                    <select
                      id="priv-dest"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full cursor-pointer rounded-lg border border-white/[0.13] bg-[#06090e] px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-white/35"
                    >
                      {DESTINATIONS.map((dest) => (
                        <option key={dest} value={dest} className="bg-[#0d1118]">
                          {dest}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="priv-size" className="mb-1 block text-xs font-medium text-[#c5cddb]">
                        Group Size
                      </label>
                      <select
                        id="priv-size"
                        value={groupSize}
                        onChange={(e) => setGroupSize(e.target.value)}
                        className="w-full cursor-pointer rounded-lg border border-white/[0.13] bg-[#06090e] px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-white/35"
                      >
                        {GROUP_SIZES.map((size) => (
                          <option key={size} value={size} className="bg-[#0d1118]">
                            {size}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="priv-pickup" className="mb-1 block text-xs font-medium text-[#c5cddb]">
                        Pickup City
                      </label>
                      <select
                        id="priv-pickup"
                        value={pickupCity}
                        onChange={(e) => setPickupCity(e.target.value)}
                        className="w-full cursor-pointer rounded-lg border border-white/[0.13] bg-[#06090e] px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-white/35"
                      >
                        <option value="Peshawar" className="bg-[#0d1118]">Peshawar</option>
                        <option value="Islamabad" className="bg-[#0d1118]">Islamabad</option>
                        <option value="Both Cities" className="bg-[#0d1118]">Both Cities</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="priv-name" className="mb-1 block text-xs font-medium text-[#c5cddb]">
                        Your Name
                      </label>
                      <input
                        id="priv-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="w-full rounded-lg border border-white/[0.13] bg-[#06090e] px-3.5 py-2.5 text-sm text-white placeholder-[#5f697b] outline-none transition-colors focus:border-white/35"
                      />
                    </div>
                    <div>
                      <label htmlFor="priv-phone" className="mb-1 block text-xs font-medium text-[#c5cddb]">
                        Phone / WhatsApp
                      </label>
                      <input
                        id="priv-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="03XX-XXXXXXX"
                        className="w-full rounded-lg border border-white/[0.13] bg-[#06090e] px-3.5 py-2.5 text-sm text-white placeholder-[#5f697b] outline-none transition-colors focus:border-white/35"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="priv-email" className="mb-1 block text-xs font-medium text-[#c5cddb]">
                      Email Address
                    </label>
                    <input
                      id="priv-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-white/[0.13] bg-[#06090e] px-3.5 py-2.5 text-sm text-white placeholder-[#5f697b] outline-none transition-colors focus:border-white/35"
                    />
                  </div>

                  <div>
                    <label htmlFor="priv-notes" className="mb-1 block text-xs font-medium text-[#c5cddb]">
                      Preferred Dates / Requests (optional)
                    </label>
                    <textarea
                      id="priv-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. 25 Jan weekend, family rooms, bonfire stop"
                      className="w-full resize-none rounded-lg border border-white/[0.13] bg-[#06090e] px-3.5 py-2 text-sm text-white placeholder-[#5f697b] outline-none transition-colors focus:border-white/35"
                    />
                  </div>

                  <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-primary-light inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                      {submitting ? 'Sending...' : 'Request Private Quote'}
                    </button>

                    <a
                      href={whatsappPrefillUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary-dark inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-xs font-semibold whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4 text-[#86c255]" />
                      WhatsApp Quote
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
