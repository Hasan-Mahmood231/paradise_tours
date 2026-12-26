/**
 * Paradise Tours — Main Application Shell
 * Coordinates tour loading, destination/budget filters, deep-linked tour
 * detail modal, traveler reviews, custom inquiry form, and VS Code kit info.
 */

import { useCallback, useEffect, useState } from 'react';
import { AmbientBackground } from './components/AmbientBackground.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import { FacilitiesSection } from './components/FacilitiesSection.tsx';
import { Footer } from './components/Footer.tsx';
import { Hero } from './components/Hero.tsx';
import { Navbar } from './components/Navbar.tsx';
import { PrivateTripSection } from './components/PrivateTripSection.tsx';
import { ReviewsSection } from './components/ReviewsSection.tsx';
import { TourDetailModal } from './components/TourDetailModal.tsx';
import { ToursSection } from './components/ToursSection.tsx';
import { VsCodeKitModal } from './components/VsCodeKitModal.tsx';
import { fetchReviews, fetchTours } from './lib/api.ts';
import type { Review, Tour } from './types.ts';

function readTourFromHash(): string | null {
  const hash = window.location.hash;
  if (hash.startsWith('#tour/')) {
    return decodeURIComponent(hash.slice('#tour/'.length)).trim() || null;
  }
  return null;
}

export default function App() {
  const [allTours, setAllTours] = useState<Tour[]>([]);
  const [filteredTours, setFilteredTours] = useState<Tour[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingTours, setLoadingTours] = useState(true);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [toursError, setToursError] = useState<string | null>(null);

  const [destinationFilter, setDestinationFilter] = useState('All');
  const [maxPriceFilter, setMaxPriceFilter] = useState('');
  const [activeTourId, setActiveTourId] = useState<string | number | null>(() => readTourFromHash());
  const [vsCodeKitOpen, setVsCodeKitOpen] = useState(false);

  // Initial load for pricing summary table and reviews
  useEffect(() => {
    let cancelled = false;

    fetchTours()
      .then((data) => {
        if (!cancelled) {
          setAllTours(data);
        }
      })
      .catch(() => {
        // Error surfaced by filtered query below
      });

    fetchReviews()
      .then((data) => {
        if (!cancelled) {
          setReviews(data);
        }
      })
      .catch(() => {
        // Gracefully keep empty list
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingReviews(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Re-fetch filtered tours via GET /api/tours?destination=&maxPrice=
  useEffect(() => {
    let cancelled = false;
    setLoadingTours(true);
    setToursError(null);

    const maxPriceNum = maxPriceFilter ? Number(maxPriceFilter) : undefined;
    fetchTours({
      destination: destinationFilter === 'All' ? undefined : destinationFilter,
      maxPrice: maxPriceNum,
    })
      .then((data) => {
        if (!cancelled) {
          setFilteredTours(data);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setToursError(err instanceof Error ? err.message : 'Unable to load tour packages.');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingTours(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [destinationFilter, maxPriceFilter]);

  // Keep modal synced with shareable #tour/<slug> hash
  useEffect(() => {
    const onHashChange = () => {
      setActiveTourId(readTourFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openTour = useCallback((tourOrSlug: Tour | string) => {
    const slug = typeof tourOrSlug === 'string' ? tourOrSlug : tourOrSlug.slug;
    setActiveTourId(slug);
    window.history.replaceState(null, '', `#tour/${encodeURIComponent(slug)}`);
  }, []);

  const closeTour = useCallback(() => {
    setActiveTourId(null);
    if (window.location.hash.startsWith('#tour/')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  const scrollToTours = useCallback(() => {
    document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleReviewAdded = useCallback(
    (newReview: Review) => {
      setReviews((prev) => [newReview, ...prev]);
      // Refresh tour average ratings cleanly
      fetchTours({
        destination: destinationFilter === 'All' ? undefined : destinationFilter,
        maxPrice: maxPriceFilter ? Number(maxPriceFilter) : undefined,
      })
        .then(setFilteredTours)
        .catch(() => {});
      fetchTours().then(setAllTours).catch(() => {});
    },
    [destinationFilter, maxPriceFilter],
  );

  return (
    <div className="relative min-h-screen bg-[#07090d] text-[#f2f4f7]">
      <AmbientBackground />

      <Navbar onBookClick={() => openTour('kalam-winter-tour')} />

      <main className="relative z-10">
        <Hero onExploreTours={scrollToTours} />

        <ToursSection
          tours={filteredTours}
          allTours={allTours.length > 0 ? allTours : filteredTours}
          loading={loadingTours}
          error={toursError}
          destinationFilter={destinationFilter}
          maxPriceFilter={maxPriceFilter}
          onDestinationChange={setDestinationFilter}
          onMaxPriceChange={setMaxPriceFilter}
          onSelectTour={openTour}
        />

        <FacilitiesSection />

        <PrivateTripSection />

        <ReviewsSection
          reviews={reviews}
          tours={allTours.length > 0 ? allTours : filteredTours}
          loading={loadingReviews}
          onReviewAdded={handleReviewAdded}
        />

        <ContactSection />
      </main>

      <Footer onOpenVsCodeKit={() => setVsCodeKitOpen(true)} />

      <TourDetailModal tourIdentifier={activeTourId} onClose={closeTour} />
      <VsCodeKitModal open={vsCodeKitOpen} onClose={() => setVsCodeKitOpen(false)} />
    </div>
  );
}
