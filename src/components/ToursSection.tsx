/**
 * Clean, balanced Tours catalog section:
 * - Symmetrical 3-column grid for the 3 photo-backed packages
 * - Sleek horizontal dark typographic card for Nathia Gali & Ayubia (no fake artwork)
 * - Clean Plus Jakarta Sans tabular PKR pricing across cards and summary table
 */

import { ArrowUpRight, Clock, MapPin, Star } from 'lucide-react';
import { formatPKR } from '../lib/config.ts';
import type { Tour } from '../types.ts';

interface ToursSectionProps {
  tours: Tour[];
  allTours: Tour[];
  loading: boolean;
  error: string | null;
  destinationFilter: string;
  maxPriceFilter: string;
  onDestinationChange: (value: string) => void;
  onMaxPriceChange: (value: string) => void;
  onSelectTour: (tour: Tour) => void;
}

const DESTINATION_TABS = ['All', 'Swat / Kalam', 'Naran / Kaghan', 'Galiyat'];

const PRICE_FILTERS = [
  { label: 'Any Budget', value: '' },
  { label: 'Up to PKR 5,000', value: '5000' },
  { label: 'Up to PKR 10,000', value: '10000' },
  { label: 'Up to PKR 15,000', value: '15000' },
];

export function ToursSection({
  tours,
  allTours,
  loading,
  error,
  destinationFilter,
  maxPriceFilter,
  onDestinationChange,
  onMaxPriceChange,
  onSelectTour,
}: ToursSectionProps) {
  const photoTours = tours.filter((t) => Boolean(t.image_url));
  const compactTours = tours.filter((t) => !t.image_url);

  return (
    <section id="tours" className="relative z-10 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#f4f6f9] sm:text-3xl">
              Tour Packages
            </h2>
            <p className="mt-1.5 max-w-[56ch] text-sm text-[#9ca5b6]">
              Choose any package below to view the day-by-day itinerary, pickup timings, and booking form.
            </p>
          </div>

          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <div
              className="flex w-full items-center gap-1 overflow-x-auto rounded-lg border border-white/[0.09] bg-[#0b0f16] p-1 sm:w-auto"
              role="group"
              aria-label="Filter tours by destination"
            >
              {DESTINATION_TABS.map((tab) => {
                const active = destinationFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => onDestinationChange(tab)}
                    className={`min-h-[36px] shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#f4f6f9] text-[#080a0f]'
                        : 'text-[#9aa4b5] hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <select
              value={maxPriceFilter}
              onChange={(e) => onMaxPriceChange(e.target.value)}
              aria-label="Filter by maximum price"
              className="min-h-[40px] w-full cursor-pointer rounded-lg border border-white/[0.11] bg-[#0b0f16] px-3 py-2 text-xs font-medium text-[#e0e5ee] outline-none transition-colors hover:border-white/25 focus:border-white/40 sm:w-auto"
            >
              {PRICE_FILTERS.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-[#0d1118] text-white">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Error / Loading / Empty states */}
        {error && (
          <div className="mt-8 rounded-xl border border-red-400/25 bg-red-950/30 px-5 py-4 text-sm text-red-200">
            {error}
          </div>
        )}

        {loading ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((skeleton) => (
              <div
                key={skeleton}
                className="dark-surface h-[430px] animate-pulse rounded-2xl bg-white/[0.03]"
              />
            ))}
          </div>
        ) : tours.length === 0 ? (
          <div className="dark-surface mt-8 rounded-2xl px-6 py-12 text-center">
            <p className="text-base font-medium text-[#eef1f5]">
              No tours match those filters.
            </p>
            <p className="mt-1.5 text-sm text-[#9aa4b5]">
              Reset the destination or budget filter to view all Paradise Tours packages.
            </p>
            <button
              type="button"
              onClick={() => {
                onDestinationChange('All');
                onMaxPriceChange('');
              }}
              className="btn-secondary-dark mt-5 cursor-pointer rounded-lg px-4 py-2 text-xs font-medium"
            >
              Show All Tours
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            {/* Clean 3-column photo cards grid */}
            {photoTours.length > 0 && (
              <div
                className={`grid gap-6 ${
                  photoTours.length === 1
                    ? 'max-w-md grid-cols-1'
                    : photoTours.length === 2
                      ? 'md:grid-cols-2'
                      : 'md:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {photoTours.map((tour) => (
                  <article
                    key={tour.id}
                    onClick={() => onSelectTour(tour)}
                    className="dark-surface dark-surface-interactive group flex cursor-pointer flex-col overflow-hidden rounded-2xl"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0a0e15]">
                      <img
                        src={tour.image_url!}
                        alt={tour.image_alt}
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: tour.image_position || '50% 50%' }}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(6,8,12,0) 55%, rgba(10,13,19,0.72) 100%)',
                        }}
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#98a2b4]">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#aeb7c6]" />
                          {tour.destination}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-[#aeb7c6]" />
                          {tour.duration_label}
                        </span>
                        {tour.review_count && tour.review_count > 0 ? (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-[#efd178]">
                              <Star className="h-3 w-3 fill-[#e5ad24] text-[#e5ad24]" />
                              <span className="num-clean font-medium">{tour.average_rating?.toFixed(1)}</span>
                            </span>
                          </>
                        ) : null}
                      </div>

                      <h3 className="font-display mt-2.5 text-[19px] font-semibold leading-snug tracking-tight text-white">
                        {tour.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-[#9ea8b9]">
                        {tour.summary}
                      </p>

                      <div className="mt-auto pt-5">
                        <div className="border-t border-white/[0.08] pt-4 text-xs text-[#8e98aa]">
                          {tour.pickup_times.map((p) => `${p.city} ${p.time}`).join(' · ')}
                        </div>

                        <div className="mt-4 flex items-end justify-between gap-3">
                          <div>
                            <p className="price-display text-[22px] font-bold leading-none text-white">
                              {formatPKR(tour.price_per_person)}
                            </p>
                            <p className="mt-1 text-[11px] text-[#838da0]">per person</p>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectTour(tour);
                            }}
                            className="btn-secondary-dark inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold"
                          >
                            View Details
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Clean horizontal dark card for photo-less package (Nathia Gali & Ayubia) */}
            {compactTours.map((tour) => (
              <article
                key={tour.id}
                onClick={() => onSelectTour(tour)}
                className="dark-surface dark-surface-interactive flex cursor-pointer flex-col justify-between gap-6 rounded-2xl p-6 md:flex-row md:items-center"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#98a2b4]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#aeb7c6]" />
                      {tour.destination}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#aeb7c6]" />
                      {tour.duration_label}
                    </span>
                    {tour.difficulty && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{tour.difficulty}</span>
                      </>
                    )}
                    {tour.review_count && tour.review_count > 0 ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#efd178]">
                          <Star className="h-3 w-3 fill-[#e5ad24] text-[#e5ad24]" />
                          <span className="num-clean font-medium">{tour.average_rating?.toFixed(1)}</span>
                        </span>
                      </>
                    ) : null}
                  </div>

                  <h3 className="font-display mt-2 text-xl font-semibold tracking-tight text-white">
                    {tour.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#9ea8b9]">
                    {tour.summary}
                  </p>
                  <p className="mt-2.5 text-xs text-[#8a94a6]">
                    Pickups: {tour.pickup_times.map((p) => `${p.city} ${p.time}`).join(' · ')}
                  </p>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-6 border-t border-white/[0.08] pt-4 md:flex-col md:items-end md:border-t-0 md:pt-0">
                  <div className="md:text-right">
                    <p className="price-display text-[22px] font-bold leading-none text-white">
                      {formatPKR(tour.price_per_person)}
                    </p>
                    <p className="mt-1 text-[11px] text-[#838da0]">per person</p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectTour(tour);
                    }}
                    className="btn-secondary-dark inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold"
                  >
                    View Details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Tour Pricing Summary Table */}
        <div id="pricing" className="mt-16 scroll-mt-24">
          <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-semibold tracking-tight text-[#f4f6f9] sm:text-2xl">
                Tour Pricing Summary
              </h3>
              <p className="mt-1 text-sm text-[#959fb1]">
                Standard per-person package rates departing from Peshawar and Islamabad.
              </p>
            </div>
            <p className="text-xs text-[#7e889b]">
              Click any row for itinerary &amp; booking
            </p>
          </div>

          {/* Mobile stacked pricing cards (zero sideways scroll) */}
          <div className="space-y-3 md:hidden">
            {allTours.map((tour) => (
              <div
                key={tour.id}
                onClick={() => onSelectTour(tour)}
                className="dark-surface cursor-pointer rounded-xl p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-[#f3f5f8]">{tour.title}</p>
                    <p className="mt-0.5 text-xs text-[#9ca5b6]">{tour.duration_label}</p>
                  </div>
                  <p className="price-display shrink-0 text-base font-bold text-[#f5d376]">
                    {formatPKR(tour.price_per_person)}
                  </p>
                </div>
                <p className="mt-2 border-t border-white/[0.07] pt-2 text-xs text-[#8f99ac]">
                  {tour.pickup_times.map((p) => `${p.city} (${p.time})`).join(' · ')}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop pricing table */}
          <div className="dark-surface hidden overflow-hidden rounded-2xl md:block">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-white/[0.09] bg-white/[0.025] text-xs font-semibold text-[#a5aebf]">
                    <th className="px-5 py-3.5 sm:px-6">Tour Package</th>
                    <th className="px-5 py-3.5 sm:px-6">Duration</th>
                    <th className="px-5 py-3.5 sm:px-6">Pickup Timings</th>
                    <th className="px-5 py-3.5 text-right sm:px-6">Price (Per Person)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {allTours.map((tour) => (
                    <tr
                      key={tour.id}
                      onClick={() => onSelectTour(tour)}
                      className="cursor-pointer transition-colors hover:bg-white/[0.04]"
                    >
                      <td className="px-5 py-4 font-semibold text-[#f3f5f8] sm:px-6">
                        {tour.title}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-[#b3bccb] sm:px-6">
                        {tour.duration_label}
                      </td>
                      <td className="px-5 py-4 text-xs text-[#98a2b4] sm:px-6">
                        {tour.pickup_times.map((p) => `${p.city} (${p.time})`).join(' · ')}
                      </td>
                      <td className="price-display whitespace-nowrap px-5 py-4 text-right text-[16px] font-bold text-[#f5d376] sm:px-6">
                        {formatPKR(tour.price_per_person)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
