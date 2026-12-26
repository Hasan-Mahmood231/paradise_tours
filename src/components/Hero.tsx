/**
 * Clean, photo-free centered dark Hero section — mobile-first responsive,
 * without stats clutter or phone number text on the front page.
 */

import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../lib/config.ts';

interface HeroProps {
  onExploreTours: () => void;
}

export function Hero({ onExploreTours }: HeroProps) {
  return (
    <section id="top" className="relative z-10 pt-10 pb-12 sm:pt-18 sm:pb-16 lg:pt-24 lg:pb-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          {/* Clean transparent-background Paradise Tours logo */}
          <img
            src={SITE_CONFIG.logoDarkUrl}
            alt="Paradise Tours"
            className="mb-5 h-20 w-auto object-contain sm:mb-6 sm:h-28"
          />

          <p className="mb-3 text-[11px] font-medium tracking-[0.06em] text-[#9aa4b5] sm:text-xs">
            Northern Areas of Pakistan · Peshawar &amp; Islamabad Pickups
          </p>

          <h1 className="font-display text-balance text-[clamp(1.95rem,7.2vw,3.9rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#f6f8fb]">
            Guided trips across Kalam, Naran &amp; Galiyat.
          </h1>

          <p className="mt-4 max-w-[56ch] text-[14.5px] leading-[1.68] text-[#a6afbe] sm:mt-5 sm:text-base">
            Small-group and private Northern Pakistan departures built for travelers coming straight from Instagram, Facebook, and TikTok. Clear PKR pricing, verified pickups, and complete day-by-day itineraries.
          </p>

          <div className="mt-7 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:items-center sm:gap-3.5">
            <button
              type="button"
              onClick={onExploreTours}
              className="btn-primary-light inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg px-6 py-3 text-sm font-semibold sm:w-auto"
            >
              Explore Tour Packages
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-dark inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 py-3 text-sm font-medium sm:w-auto"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
