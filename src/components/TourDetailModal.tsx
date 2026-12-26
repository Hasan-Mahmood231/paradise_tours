/**
 * Tour Detail Modal showing complete itinerary, attractions, pickup schedule,
 * inclusions, exclusions, important notes, tour reviews, and Booking Request form.
 */

import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Star,
  X,
} from 'lucide-react';
import { fetchTourDetail, submitBooking } from '../lib/api.ts';
import { buildWhatsAppTourUrl, formatDisplayDate, formatPKR } from '../lib/config.ts';
import type { BookingResponse, TourDetail } from '../types.ts';

interface TourDetailModalProps {
  tourIdentifier: string | number | null;
  onClose: () => void;
}

export function TourDetailModal({ tourIdentifier, onClose }: TourDetailModalProps) {
  const [detail, setDetail] = useState<TourDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [travelers, setTravelers] = useState(1);
  const [pickupCity, setPickupCity] = useState('Islamabad');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingResponse | null>(null);

  useEffect(() => {
    if (!tourIdentifier) {
      setDetail(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);
    setConfirmation(null);
    setFormError(null);

    fetchTourDetail(tourIdentifier)
      .then((data) => {
        if (!cancelled) {
          setDetail(data);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load tour details.');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [tourIdentifier]);

  useEffect(() => {
    if (!tourIdentifier) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [tourIdentifier, onClose]);

  if (!tourIdentifier) {
    return null;
  }

  const estimatedTotal = detail ? detail.price_per_person * Math.max(1, travelers) : 0;

  async function handleBookingSubmit(e: FormEvent) {
    e.preventDefault();
    if (!detail) return;
    setFormError(null);

    if (customerName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (phone.trim().length < 7) {
      setFormError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitBooking({
        tour_id: detail.id,
        customer_name: customerName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        travelers: Number(travelers),
        pickup_city: pickupCity,
        notes: notes.trim(),
      });
      setConfirmation(response);
      setCustomerName('');
      setPhone('');
      setEmail('');
      setTravelers(1);
      setNotes('');
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : 'Failed to submit booking request.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-0 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={detail ? `${detail.title} details and booking` : 'Tour details'}
      onClick={onClose}
    >
      <div
        className="dark-surface relative flex h-[100dvh] w-full max-w-[1040px] flex-col overflow-hidden rounded-none border-0 bg-[#0b0e14] sm:h-auto sm:max-h-[92vh] sm:rounded-2xl sm:border sm:border-white/[0.14]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0a0d13]/95 px-4 py-3 sm:px-6 sm:py-3.5">
          <div className="min-w-0">
            <p className="truncate font-display text-base font-semibold text-white sm:text-lg">
              {detail ? detail.title : 'Loading tour package...'}
            </p>
            {detail && (
              <p className="num-clean truncate text-xs text-[#929caf]">
                {detail.destination} · {detail.duration_label} · {formatPKR(detail.price_per_person)} per person
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="ml-3 inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-[#d0d6e0] transition-colors hover:bg-white/[0.08] hover:text-white"
            aria-label="Close tour details"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="flex h-72 items-center justify-center text-sm text-[#959fb1]">
              Loading itinerary and pricing...
            </div>
          ) : error || !detail ? (
            <div className="p-8 text-center">
              <p className="text-sm text-red-300">{error || 'Tour not found.'}</p>
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary-dark mt-4 cursor-pointer rounded-lg px-4 py-2 text-xs font-medium"
              >
                Close
              </button>
            </div>
          ) : (
            <div>
              {/* Header Banner: photo when provided, clean sleek dark header when not */}
              {detail.image_url ? (
                <div className="relative aspect-[16/7] max-h-[300px] w-full overflow-hidden bg-[#0a0e16]">
                  <img
                    src={detail.image_url}
                    alt={detail.image_alt}
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: detail.image_position || '50% 50%' }}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(7,9,13,0.14) 0%, rgba(11,14,20,0.9) 100%)',
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#dce2ec]">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#e5ad24]" />
                          {detail.region}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-[#e5ad24]" />
                          {detail.duration_label}
                        </span>
                        {detail.difficulty && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{detail.difficulty}</span>
                          </>
                        )}
                      </div>
                      <h2 className="font-display mt-1.5 text-2xl font-semibold text-white sm:text-3xl">
                        {detail.title}
                      </h2>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="price-display text-2xl font-bold text-[#f5d376]">
                        {formatPKR(detail.price_per_person)}
                      </p>
                      <p className="text-xs text-[#b5bece]">per person</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] bg-white/[0.02] px-5 py-6 sm:px-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#a5aebf]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#e5ad24]" />
                        {detail.region}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#e5ad24]" />
                        {detail.duration_label}
                      </span>
                      {detail.difficulty && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{detail.difficulty}</span>
                        </>
                      )}
                    </div>
                    <h2 className="font-display mt-1.5 text-2xl font-semibold text-white sm:text-3xl">
                      {detail.title}
                    </h2>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="price-display text-2xl font-bold text-[#f5d376]">
                      {formatPKR(detail.price_per_person)}
                    </p>
                    <p className="text-xs text-[#9ca5b6]">per person</p>
                  </div>
                </div>
              )}

              {/* Two-column body */}
              <div className="grid gap-8 p-5 sm:p-6 lg:grid-cols-12 lg:gap-9 lg:p-7">
                {/* Left details column */}
                <div className="space-y-8 lg:col-span-7">
                  <div>
                    <p className="text-sm leading-relaxed text-[#c2cad7]">{detail.summary}</p>
                    {detail.duration_note && (
                      <p className="mt-2 text-xs text-[#8f99ac]">{detail.duration_note}</p>
                    )}
                    <p className="mt-2 text-xs text-[#9aa4b5]">
                      <span className="text-[#dce2ec]">Departures:</span> {detail.departure_dates}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      Pickup Locations &amp; Timings
                    </h3>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {detail.pickup_times.map((pickup) => (
                        <div
                          key={pickup.city}
                          className="rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3"
                        >
                          <p className="text-xs text-[#919bad]">{pickup.city}</p>
                          <p className="num-clean mt-0.5 text-sm font-semibold text-[#f2f4f7]">
                            {pickup.time}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      Attractions Covered
                    </h3>
                    <ul className="mt-3 grid gap-2 text-sm text-[#c2cad7] sm:grid-cols-2">
                      {detail.attractions.map((spot) => (
                        <li key={spot} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/45" />
                          <span>{spot}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      Itinerary
                    </h3>
                    <div className="mt-4 divide-y divide-white/[0.07] rounded-xl border border-white/[0.08] bg-white/[0.02]">
                      {detail.itinerary_days.map((day) => (
                        <div key={day.id} className="p-4">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span className="num-clean text-xs font-semibold text-[#e5ad24]">
                              {day.label}
                            </span>
                            <span className="text-sm font-semibold text-[#f1f4f8]">
                              {day.title}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#a8b1c0]">
                            {day.details}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        Package Includes
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm text-[#c3cbd8]">
                        {detail.inclusions.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7eb353]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        Important Notes &amp; Exclusions
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm text-[#aeb6c6]">
                        {detail.important_notes.map((note) => (
                          <li key={note} className="flex items-start gap-2">
                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#e5ad24]" />
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {detail.reviews.length > 0 && (
                    <div className="border-t border-white/[0.08] pt-6">
                      <h3 className="font-display text-base font-semibold text-white">
                        Traveler Reviews ({detail.reviews.length})
                      </h3>
                      <div className="mt-3 space-y-3">
                        {detail.reviews.map((rev) => (
                          <div
                            key={rev.id}
                            className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-semibold text-[#f2f4f7]">
                                {rev.customer_name}
                              </span>
                              <span className="inline-flex items-center gap-0.5">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-3 w-3 ${
                                      i < rev.rating
                                        ? 'fill-[#e5ad24] text-[#e5ad24]'
                                        : 'text-white/20'
                                    }`}
                                  />
                                ))}
                              </span>
                            </div>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#a8b1c0]">
                              {rev.comment}
                            </p>
                            <p className="mt-2 text-[11px] text-[#788296]">
                              {formatDisplayDate(rev.created_at)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Booking Request column */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-white/[0.11] bg-[#0f141d] p-5 soft-white-shadow sm:p-6">
                    <h3 className="font-display text-lg font-semibold text-white">
                      Request Seat Booking
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#929caf]">
                      No online card charge today. Submit your details to receive a Booking Reference ID, and our team will confirm seats by phone or WhatsApp.
                    </p>

                    {confirmation ? (
                      <div className="mt-5 rounded-xl border border-[#6da343]/40 bg-[#6da343]/10 p-4">
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#86c255]" />
                          <div>
                            <p className="text-sm font-semibold text-white">
                              Booking Request Received
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#d0dac8]">
                              {confirmation.message}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 space-y-2 rounded-lg bg-[#090d13]/80 p-3.5 text-xs">
                          <div className="flex justify-between gap-2">
                            <span className="text-[#8f99ac]">Reference ID</span>
                            <span className="num-clean font-bold text-[#f5d376]">
                              {confirmation.booking_ref}
                            </span>
                          </div>
                          <div className="flex justify-between gap-2">
                            <span className="text-[#8f99ac]">Estimated Total</span>
                            <span className="price-display font-bold text-white">
                              {formatPKR(confirmation.estimated_total)}
                            </span>
                          </div>
                          <div className="flex justify-between gap-2">
                            <span className="text-[#8f99ac]">Pickup City</span>
                            <span className="text-[#dce2ec]">
                              {confirmation.booking.pickup_city}
                            </span>
                          </div>
                        </div>

                        <div className="mt-4 flex flex-col gap-2">
                          <a
                            href={buildWhatsAppTourUrl(
                              `${detail.title} (Ref: ${confirmation.booking_ref})`,
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary-light inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold"
                          >
                            <MessageCircle className="h-4 w-4" />
                            Send Reference on WhatsApp
                          </a>
                          <button
                            type="button"
                            onClick={() => setConfirmation(null)}
                            className="btn-secondary-dark cursor-pointer rounded-lg px-4 py-2 text-xs font-medium"
                          >
                            Submit Another Request
                          </button>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleBookingSubmit} className="mt-5 space-y-3.5" noValidate>
                        {formError && (
                          <div className="rounded-lg border border-red-400/30 bg-red-950/40 px-3 py-2.5 text-xs text-red-200">
                            {formError}
                          </div>
                        )}

                        <div>
                          <label htmlFor="booking-name" className="mb-1 block text-xs font-medium text-[#c2cad7]">
                            Full Name
                          </label>
                          <input
                            id="booking-name"
                            type="text"
                            required
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder="e.g. Muhammad Usman"
                            className="w-full rounded-lg border border-white/[0.12] bg-[#080b10] px-3.5 py-2.5 text-sm text-white placeholder-[#606a7c] outline-none transition-colors focus:border-white/35"
                          />
                        </div>

                        <div className="grid gap-3.5 sm:grid-cols-2">
                          <div>
                            <label htmlFor="booking-phone" className="mb-1 block text-xs font-medium text-[#c2cad7]">
                              Phone / WhatsApp
                            </label>
                            <input
                              id="booking-phone"
                              type="tel"
                              required
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="03XX-XXXXXXX"
                              className="w-full rounded-lg border border-white/[0.12] bg-[#080b10] px-3.5 py-2.5 text-sm text-white placeholder-[#606a7c] outline-none transition-colors focus:border-white/35"
                            />
                          </div>

                          <div>
                            <label htmlFor="booking-travelers" className="mb-1 block text-xs font-medium text-[#c2cad7]">
                              Travelers
                            </label>
                            <input
                              id="booking-travelers"
                              type="number"
                              min={1}
                              max={40}
                              required
                              value={travelers}
                              onChange={(e) => setTravelers(Math.max(1, Math.min(40, Number(e.target.value) || 1)))}
                              className="num-clean w-full rounded-lg border border-white/[0.12] bg-[#080b10] px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-white/35"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="booking-email" className="mb-1 block text-xs font-medium text-[#c2cad7]">
                            Email Address
                          </label>
                          <input
                            id="booking-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full rounded-lg border border-white/[0.12] bg-[#080b10] px-3.5 py-2.5 text-sm text-white placeholder-[#606a7c] outline-none transition-colors focus:border-white/35"
                          />
                        </div>

                        <div>
                          <label htmlFor="booking-pickup" className="mb-1 block text-xs font-medium text-[#c2cad7]">
                            Pickup City
                          </label>
                          <select
                            id="booking-pickup"
                            value={pickupCity}
                            onChange={(e) => setPickupCity(e.target.value)}
                            className="w-full cursor-pointer rounded-lg border border-white/[0.12] bg-[#080b10] px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-white/35"
                          >
                            <option value="Peshawar" className="bg-[#0d1118]">Peshawar</option>
                            <option value="Islamabad" className="bg-[#0d1118]">Islamabad</option>
                            <option value="Custom" className="bg-[#0d1118]">Custom / Private Group Pickup</option>
                          </select>
                        </div>

                        <div>
                          <label htmlFor="booking-notes" className="mb-1 block text-xs font-medium text-[#c2cad7]">
                            Notes (optional)
                          </label>
                          <textarea
                            id="booking-notes"
                            rows={2}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Preferred date, room sharing, or questions"
                            className="w-full resize-none rounded-lg border border-white/[0.12] bg-[#080b10] px-3.5 py-2 text-sm text-white placeholder-[#606a7c] outline-none transition-colors focus:border-white/35"
                          />
                        </div>

                        <div className="flex items-center justify-between border-t border-white/[0.08] pt-3.5 text-sm">
                          <span className="text-[#9aa4b5]">
                            Estimated Total ({travelers} {travelers === 1 ? 'person' : 'people'})
                          </span>
                          <span className="price-display text-lg font-bold text-[#f5d376]">
                            {formatPKR(estimatedTotal)}
                          </span>
                        </div>

                        <button
                          type="submit"
                          disabled={submitting}
                          className="btn-primary-light w-full cursor-pointer rounded-lg px-4 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {submitting ? 'Submitting Request...' : 'Submit Booking Request'}
                        </button>

                        <a
                          href={buildWhatsAppTourUrl(detail.title)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary-dark inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-medium"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          Book via WhatsApp ({detail.whatsapp_contact})
                        </a>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
