/**
 * Sticky top navigation bar following a clean three-zone layout:
 * Logo & brand mark — 4 single-line links — 1 primary booking action.
 */

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../lib/config.ts';

interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Tours', href: '#tours' },
    { label: 'Facilities', href: '#facilities' },
    { label: 'Private Trips', href: '#private-trips' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#07090d]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:h-[68px] sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Clean transparent Paradise Tours logo */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/50 sm:gap-2.5"
          aria-label="Paradise Tours Home"
        >
          <img
            src={SITE_CONFIG.logoDarkUrl}
            alt="Paradise Tours logo"
            className="h-9 w-auto object-contain sm:h-11"
          />
          <span className="font-display text-[15px] font-semibold tracking-tight text-[#f3f5f8] sm:text-lg">
            Paradise Tours
          </span>
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          className="hidden items-center gap-7 text-sm font-medium text-[#a8b0be] md:flex"
          aria-label="Primary navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors hover:border-white/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/50"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden shrink-0 items-center md:flex">
          <button
            type="button"
            onClick={onBookClick}
            className="btn-primary-light whitespace-nowrap shrink-0 cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold tracking-wide"
          >
            Book a Tour
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-[#e8ecf2] transition-colors hover:bg-white/[0.06] md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Collapsible mobile menu */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#0b0e14]/98 px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#c8d0dc] transition-colors hover:bg-white/[0.05] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="btn-primary-light mt-2 w-full cursor-pointer rounded-lg px-4 py-2.5 text-center text-sm font-semibold"
            >
              Book a Tour
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
