/**
 * Attractive dark Facilities section presenting everything included across
 * Paradise Tours departures in clean icon-paired cards with subtle white shadows.
 */

import {
  BedDouble,
  BriefcaseMedical,
  Bus,
  Compass,
  Fuel,
  ShieldCheck,
  Snowflake,
  Utensils,
} from 'lucide-react';
import { SITE_CONFIG } from '../lib/config.ts';

interface FacilityItem {
  title: string;
  description: string;
  note: string;
  icon: typeof Bus;
}

const FACILITIES: FacilityItem[] = [
  {
    title: 'Air-Conditioned Transport',
    description:
      'Comfortable round-trip AC coasters and vehicles departing on schedule from Peshawar and Islamabad.',
    note: 'All packages',
    icon: Bus,
  },
  {
    title: 'Hotel Accommodation',
    description:
      'Clean, vetted hotels arranged in Kalam Valley, Batakundi (Barwai), and Naran on multi-day trips.',
    note: 'Multi-day tours',
    icon: BedDouble,
  },
  {
    title: 'Daily Meals Included',
    description:
      'Fresh breakfast and dinner on overnight tours, and breakfast plus group lunch on one-day trips.',
    note: 'Breakfast & dinner/lunch',
    icon: Utensils,
  },
  {
    title: 'Guide & Tour Management',
    description:
      'Experienced local guides and on-ground coordinators handling timing, sightseeing stops, and trekking support.',
    note: 'Dedicated team',
    icon: Compass,
  },
  {
    title: 'Fuel, Tolls & Parking',
    description:
      'All highway fuel, motorway tolls, and parking fees are covered upfront on our Galiyat one-day packages.',
    note: 'One-day trips',
    icon: Fuel,
  },
  {
    title: 'Basic First-Aid Kit',
    description:
      'Essential first-aid supplies carried on every departure and guided hike for peace of mind.',
    note: 'On every trip',
    icon: BriefcaseMedical,
  },
  {
    title: 'Safe Group Environment',
    description:
      'Well-organized, respectful atmosphere suited for friends, university batches, couples, and families.',
    note: 'Verified departures',
    icon: ShieldCheck,
  },
  {
    title: 'Weather-Ready Planning',
    description:
      'Flexible winter routes and honest road updates for Mahodand, Andarab, Babusar Top, and Galiyat trails.',
    note: 'Seasonal safety',
    icon: Snowflake,
  },
];

export function FacilitiesSection() {
  return (
    <section
      id="facilities"
      className="relative z-10 border-t border-white/[0.08] py-12 sm:py-16 lg:py-22"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header Lockup with Transparent Paradise Tours Logo */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <img
            src={SITE_CONFIG.logoDarkUrl}
            alt="Paradise Tours"
            className="mb-3.5 h-14 w-auto object-contain sm:mb-4 sm:h-16"
          />
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#f5f7fa] sm:text-3xl lg:text-[34px]">
            Our Facilities
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#9ea8b9] sm:text-[15px]">
            Every Paradise Tours departure is organized around comfort, safety, and transparent pricing — so you can focus on the mountains.
          </p>
        </div>

        {/* Clean responsive grid: 1 col mobile, 2 col tablet, 4 col desktop */}
        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {FACILITIES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="dark-surface dark-surface-interactive group flex flex-col rounded-2xl p-4 sm:p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.045] text-[#f2f4f7] shadow-[0_0_16px_rgba(255,255,255,0.06)] transition-colors group-hover:border-white/25 group-hover:text-[#f5d376]">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </div>
                </div>

                <h3 className="font-display text-[17px] font-semibold tracking-tight text-white">
                  {item.title}
                </h3>

                <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-[#9ca5b6]">
                  {item.description}
                </p>

                <p className="mt-4 border-t border-white/[0.07] pt-3 text-xs font-medium text-[#b5bece]">
                  {item.note}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
