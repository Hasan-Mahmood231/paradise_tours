/**
 * Quiet sleek dark footer with Paradise Tours logo, mirror links,
 * WhatsApp contact, and VS Code starter kit info trigger.
 */

import { Code2 } from 'lucide-react';
import { SITE_CONFIG } from '../lib/config.ts';

interface FooterProps {
  onOpenVsCodeKit: () => void;
}

export function Footer({ onOpenVsCodeKit }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#06080b]/90 py-10">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <img
              src={SITE_CONFIG.logoDarkUrl}
              alt="Paradise Tours logo"
              className="brand-logo-blend h-12 w-auto object-contain"
            />
            <div>
              <p className="font-display text-base font-semibold text-white">
                Paradise Tours
              </p>
              <p className="text-xs text-[#8892a5]">
                Northern Areas of Pakistan · WhatsApp {SITE_CONFIG.whatsappDisplay}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#9aa4b5]">
            <a href="#tours" className="transition-colors hover:text-white">
              Tours
            </a>
            <a href="#facilities" className="transition-colors hover:text-white">
              Facilities
            </a>
            <a href="#private-trips" className="transition-colors hover:text-white">
              Private Trips
            </a>
            <a href="#reviews" className="transition-colors hover:text-white">
              Reviews
            </a>
            <a href="#contact" className="transition-colors hover:text-white">
              Contact
            </a>
            <button
              type="button"
              onClick={onOpenVsCodeKit}
              className="inline-flex cursor-pointer items-center gap-1.5 text-[#b7c0d0] transition-colors hover:text-white"
            >
              <Code2 className="h-3.5 w-3.5" />
              VS Code Kit
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-[#6f798c] sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Paradise Tours. All rights reserved.</p>
          <p>Departures from Peshawar &amp; Islamabad.</p>
        </div>
      </div>
    </footer>
  );
}
