/**
 * Persistent server-side data store for Paradise Tours.
 *
 * Uses a local JSON file (data/paradise_tours.json) so the app works
 * immediately without requiring external database setup in preview.
 * For the standalone PostgreSQL + pg version, see the /paradise-tours folder.
 */

import fs from 'fs';
import path from 'path';

export interface StoredPickupTime {
  city: string;
  time: string;
}

export interface StoredTour {
  id: number;
  slug: string;
  title: string;
  destination: string;
  region: string;
  duration_days: number;
  duration_label: string;
  duration_note?: string;
  price_per_person: number;
  difficulty?: string;
  image_url: string | null;
  image_alt: string;
  image_position?: string;
  summary: string;
  attractions: string[];
  pickup_times: StoredPickupTime[];
  inclusions: string[];
  exclusions: string[];
  important_notes: string[];
  departure_dates: string;
  whatsapp_contact: string;
}

export interface StoredItineraryDay {
  id: number;
  tour_id: number;
  day_number: number;
  label: string;
  title: string;
  details: string;
}

export interface StoredBooking {
  id: number;
  booking_ref: string;
  tour_id: number;
  customer_name: string;
  phone: string;
  email: string;
  travelers: number;
  pickup_city: string;
  notes: string;
  estimated_total: number;
  created_at: string;
}

export interface StoredReview {
  id: number;
  tour_id: number;
  customer_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface StoredInquiry {
  id: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  created_at: string;
}

interface DatabaseState {
  tours: StoredTour[];
  itinerary_days: StoredItineraryDay[];
  bookings: StoredBooking[];
  reviews: StoredReview[];
  inquiries: StoredInquiry[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'paradise_tours.json');

/**
 * Initial seed dataset matching Paradise Tours' real Northern Pakistan packages,
 * accurate pricing summary, itineraries, and attached destination photography.
 */
function createSeedData(): DatabaseState {
  return {
    tours: [
      /* === TOUR 1: Kalam Winter Tour (Mahodand Lake Photo) === */
      {
        id: 1,
        slug: 'kalam-winter-tour',
        title: 'Kalam Winter Tour',
        destination: 'Swat / Kalam',
        region: 'Swat Valley',
        duration_days: 2,
        duration_label: '2 Days / 2 Nights',
        duration_note: 'Overnight Night 0 departure plus 2 sightseeing days in Kalam Valley.',
        price_per_person: 8500,
        difficulty: 'Easy',
        image_url: '/assets/aistudio/mahodand_a021fdfd.jpeg',
        image_alt: 'Snow-covered Mahodand Lake surrounded by pine trees and rugged Swat peaks in winter',
        image_position: '50% 52%',
        summary:
          'Overnight escape into snow-blanketed Kalam Valley featuring Mahodand Lake, Ushu Forest, Saifullah Lake, Paloga Valley, and Andarab Lake (weather permitting).',
        attractions: [
          'Kalam Valley',
          'Andarab Lake (subject to weather and road conditions)',
          'Mahodand Lake',
          'Saifullah Lake',
          'Ushu Forest',
          'Paloga Valley',
          'Kalam Bazaar',
        ],
        pickup_times: [
          { city: 'Peshawar', time: '10:00 PM (Night)' },
          { city: 'Islamabad', time: '1:00 AM (Night)' },
        ],
        inclusions: [
          'Air-conditioned transport',
          'Hotel accommodation in Kalam',
          'Daily breakfast and dinner',
          'Tour management and guide',
          'Group travel environment',
        ],
        exclusions: [
          'Jeep charges for sightseeing points (paid separately by participants)',
          'Personal meals, snacks, and boating fees',
        ],
        important_notes: [
          'Jeep charges for sightseeing points are not included and must be paid separately by participants.',
          'Visit to Andarab Lake depends on weather and road accessibility on the day of travel.',
        ],
        departure_dates: 'Every Friday Night (Winter Season Departures)',
        whatsapp_contact: '0328-5764570',
      },

      /* === TOUR 2: Naran, Babusar Top & Shogran Tour (Turquoise Alpine Lake Photo) === */
      {
        id: 2,
        slug: 'naran-babusar-shogran-tour',
        title: 'Naran, Babusar Top & Shogran Tour',
        destination: 'Naran / Kaghan',
        region: 'Kaghan Valley',
        duration_days: 3,
        duration_label: '3 Days / 2 Nights',
        duration_note: 'Covers Batakundi (Barwai), Babusar Top, Naran, and Shogran Valley.',
        price_per_person: 13000,
        difficulty: 'Easy – Moderate',
        image_url: '/assets/aistudio/lake_d34d9725.jpeg',
        image_alt: 'Vibrant turquoise alpine mountain lake nestled between rugged snowy ridges in Kaghan Valley',
        image_position: '50% 48%',
        summary:
          'High-altitude Kaghan Valley road trip connecting Lulusar Lake, Babusar Top, Lalazar Meadows, Saif ul Malook Lake, Shogran, and Siri Paye Meadows.',
        attractions: [
          'Babusar Top',
          'Lulusar Lake',
          'Lalazar Meadows',
          'Saif ul Malook Lake',
          'Shogran Valley',
          'Siri Paye Meadows',
          'Naran Bazaar',
          'Kaghan Valley & Batakundi (Barwai)',
        ],
        pickup_times: [
          { city: 'Peshawar', time: '10:00 PM (Night)' },
          { city: 'Islamabad', time: '1:00 AM (Night)' },
        ],
        inclusions: [
          'Air-conditioned transport',
          'Hotel accommodation (Batakundi/Barwai & Naran)',
          'Daily breakfast and dinner',
          'Professional tour guide and management',
        ],
        exclusions: [
          'Jeep charges for Saif ul Malook Lake, Lalazar Meadows, and Siri Paye Meadows',
          'Personal expenses, snacks, and optional activities',
        ],
        important_notes: [
          'Jeep charges for Saif ul Malook Lake, Lalazar Meadows, and Siri Paye Meadows are not included in the package.',
          'Road access to Babusar Top, Lulusar Lake, and Saif ul Malook Lake depends on seasonal weather conditions.',
        ],
        departure_dates: 'Weekly Departures (Seasonal — Weather Permitting)',
        whatsapp_contact: '0328-5764570',
      },

      /* === TOUR 3: Mushkpuri Top One-Day Tour (Snowy Summit Hikers Photo) === */
      {
        id: 3,
        slug: 'mushkpuri-top-one-day-tour',
        title: 'Mushkpuri Top One-Day Tour',
        destination: 'Galiyat',
        region: 'Galiyat Hills',
        duration_days: 1,
        duration_label: '1 Day',
        duration_note: 'Guided day hike to the 2,800 m summit of Mushkpuri Top.',
        price_per_person: 4000,
        difficulty: 'Moderate',
        image_url: '/assets/aistudio/mashkapore_top_8c5fba61.jpeg',
        image_alt: 'Two hikers climbing the snow-covered ridge trail toward pine trees on Mushkpuri Top under bright mountain clouds',
        image_position: '50% 62%',
        summary:
          'Guided summit hike to Mushkpuri Top (2,800 m), the second-highest peak in Galiyat, with views across Kashmir Valley and free time in Nathia Gali Bazaar.',
        attractions: [
          'Mushkpuri Top (2,800 m summit, second-highest peak in Galiyat)',
          'Dunga Gali Base Camp',
          'Dunga Gali – Ayubia Pipeline Track',
          'Nathia Gali Bazaar',
          'Scenic Galiyat & Kashmir Valley Viewpoints',
        ],
        pickup_times: [
          { city: 'Peshawar', time: '5:30 AM' },
          { city: 'Islamabad', time: '8:00 AM' },
        ],
        inclusions: [
          'Air-conditioned transport (round trip)',
          'Breakfast and lunch (or group meal as per package)',
          'Tour guide and trekking assistance',
          'Fuel, road tolls, and parking fees',
          'Basic first-aid kit',
        ],
        exclusions: [
          'Entry tickets and horse riding charges',
          'Personal snacks and drinking water bottles',
        ],
        important_notes: [
          'Entry tickets, personal snacks, drinking water bottles, and horse riding charges are not included.',
          'Wear sturdy trekking or jogging shoes with good grip, as the trail can be steep, muddy, or icy depending on the season.',
          'Carry a warm jacket and layers, especially in winter, as temperatures drop significantly at the summit.',
        ],
        departure_dates: 'Every Sunday & Custom Group Dates',
        whatsapp_contact: '0328-5764570',
      },

      /* === TOUR 4: Nathia Gali & Ayubia One-Day Trip === */
      {
        id: 4,
        slug: 'nathia-gali-ayubia-one-day-trip',
        title: 'Nathia Gali & Ayubia One-Day Trip',
        destination: 'Galiyat',
        region: 'Galiyat Hills',
        duration_days: 1,
        duration_label: '1 Day',
        duration_note: 'Relaxed forest trail and sightseeing day trip through Galiyat.',
        price_per_person: 4000,
        difficulty: 'Easy',
        image_url: null,
        image_alt: 'Topographic ridge line illustration for Nathia Gali and Ayubia National Park in Galiyat',
        summary:
          'One-day scenic getaway covering Ayubia National Park, the pine-shaded Dunga Gali – Ayubia Pipeline Track, and Nathia Gali Bazaar from Peshawar and Islamabad.',
        attractions: [
          'Ayubia National Park',
          'Dunga Gali – Ayubia Pipeline Track',
          'Nathia Gali Bazaar',
          'Ayubia Chairlift Point (if operational)',
          'Scenic Galiyat Forest Viewpoints',
        ],
        pickup_times: [
          { city: 'Peshawar', time: '5:30 AM' },
          { city: 'Islamabad', time: '8:00 AM' },
        ],
        inclusions: [
          'Air-conditioned transport (round trip)',
          'Breakfast and lunch (or group meal as per package)',
          'Tour guide and management',
          'Fuel, road tolls, and parking fees',
          'Basic first-aid kit',
        ],
        exclusions: [
          'Entry tickets and chairlift fees (if operational)',
          'Personal expenses, snacks, and drinks',
        ],
        important_notes: [
          'Entry tickets, chairlift fees (if operational), and personal expenses are not included.',
          'Wear comfortable walking shoes with good grip, as forest trails can be muddy after rain or icy in winter.',
          'Winter itineraries remain flexible depending on snowfall and road conditions.',
        ],
        departure_dates: 'Every Weekend & Custom Private Bookings',
        whatsapp_contact: '0328-5764570',
      },
    ],
    itinerary_days: [
      // Kalam Winter Tour (tour_id = 1)
      {
        id: 1,
        tour_id: 1,
        day_number: 0,
        label: 'Night 0',
        title: 'Departure from Peshawar & Islamabad',
        details:
          'Pickup from Peshawar at 10:00 PM and Islamabad at 1:00 AM. Overnight journey toward Swat Valley.',
      },
      {
        id: 2,
        tour_id: 1,
        day_number: 1,
        label: 'Day 1',
        title: 'Andarab Lake & Arrival in Kalam',
        details:
          'Breakfast stop en route. Visit Andarab Lake if road and weather conditions permit; otherwise, proceed directly to Kalam. Hotel check-in, rest, dinner, and overnight stay in Kalam.',
      },
      {
        id: 3,
        tour_id: 1,
        day_number: 2,
        label: 'Day 2',
        title: 'Mahodand Lake, Ushu Forest & Return',
        details:
          'Breakfast at the hotel. Full-day sightseeing of Mahodand Lake, Saifullah Lake, Ushu Forest, and Paloga Valley (subject to weather and road conditions). Departure for the return journey in the afternoon (around 4:00 PM).',
      },

      // Naran, Babusar Top & Shogran Tour (tour_id = 2)
      {
        id: 4,
        tour_id: 2,
        day_number: 0,
        label: 'Night 0',
        title: 'Overnight Departure via Hazara Motorway',
        details:
          'Pickup from Peshawar at 10:00 PM and Islamabad at 1:00 AM. Overnight journey via Hazara Motorway.',
      },
      {
        id: 5,
        tour_id: 2,
        day_number: 1,
        label: 'Day 1',
        title: 'Kaghan Valley & Batakundi (Barwai)',
        details:
          'Travel through Mansehra, Balakot, and Kaghan Valley with refreshment stops en route. Arrive in Batakundi (Barwai) by evening. Hotel check-in, dinner, and overnight stay in Barwai.',
      },
      {
        id: 6,
        tour_id: 2,
        day_number: 2,
        label: 'Day 2',
        title: 'Babusar Top, Lulusar Lake & Lalazar Meadows',
        details:
          'Breakfast at the hotel. Depart for Babusar Top with a photo stop at Lulusar Lake. Explore Babusar Top and visit Lalazar Meadows on the return route. Reach Naran by evening, check in at the hotel, explore Naran Bazaar, followed by dinner and overnight stay in Naran.',
      },
      {
        id: 7,
        tour_id: 2,
        day_number: 3,
        label: 'Day 3',
        title: 'Saif ul Malook, Shogran & Siri Paye',
        details:
          'Breakfast at the hotel. Morning excursion to Saif ul Malook Lake. Depart for Shogran Valley and visit Siri Paye Meadows. Afternoon departure for the return journey to Islamabad and Peshawar.',
      },

      // Mushkpuri Top One-Day Tour (tour_id = 3)
      {
        id: 8,
        tour_id: 3,
        day_number: 1,
        label: 'Morning',
        title: 'Early Departure via Galiyat Route',
        details:
          'Early departure from Peshawar (5:30 AM) and Islamabad (8:00 AM) via the Galiyat route. Refreshment stop en route.',
      },
      {
        id: 9,
        tour_id: 3,
        day_number: 2,
        label: 'Midday',
        title: 'Guided Hike from Dunga Gali Base Camp',
        details:
          'Arrive at Dunga Gali (the base point). Start the guided hike to Mushkpuri Top (approx. 3–4 km one way, taking 2 to 3 hours depending on pace).',
      },
      {
        id: 10,
        tour_id: 3,
        day_number: 3,
        label: 'Afternoon',
        title: 'Mushkpuri Top Summit & Descent',
        details:
          'Reach the summit meadows of Mushkpuri Top for panoramic views, photography, and rest. Descend back to Dunga Gali or toward the Nathia Gali side (approx. 1.5 hours).',
      },
      {
        id: 11,
        tour_id: 3,
        day_number: 4,
        label: 'Late Afternoon',
        title: 'Lunch & Nathia Gali Bazaar',
        details: 'Lunch break and free time to explore Nathia Gali Bazaar.',
      },
      {
        id: 12,
        tour_id: 3,
        day_number: 5,
        label: 'Evening',
        title: 'Return Journey',
        details:
          'Depart for Islamabad and Peshawar with expected arrival by night.',
      },

      // Nathia Gali & Ayubia One-Day Trip (tour_id = 4)
      {
        id: 13,
        tour_id: 4,
        day_number: 1,
        label: 'Morning',
        title: 'Departure from Peshawar & Islamabad',
        details:
          'Early pickup from Peshawar (5:30 AM) and Islamabad (8:00 AM). Drive toward Galiyat with a breakfast stop en route.',
      },
      {
        id: 14,
        tour_id: 4,
        day_number: 2,
        label: 'Midday',
        title: 'Ayubia National Park & Pipeline Track',
        details:
          'Guided walk along the scenic Dunga Gali – Ayubia Pipeline Track through pine forests, plus optional visit to Ayubia Chairlift Point if operational.',
      },
      {
        id: 15,
        tour_id: 4,
        day_number: 3,
        label: 'Afternoon',
        title: 'Nathia Gali Bazaar & Lunch Break',
        details:
          'Relaxed lunch stop followed by free time to explore Nathia Gali Bazaar and nearby valley viewpoints.',
      },
      {
        id: 16,
        tour_id: 4,
        day_number: 4,
        label: 'Evening',
        title: 'Return Drive',
        details:
          'Departure from Nathia Gali for Islamabad and Peshawar with arrival by night.',
      },
    ],
    bookings: [],
    reviews: [
      {
        id: 1,
        tour_id: 1,
        customer_name: 'Hamza Afridi',
        rating: 5,
        comment:
          'Mahodand Lake in full snow was unforgettable. Transport from Peshawar left right on time and the hotel dinner in Kalam was warm and filling.',
        created_at: '2026-01-19T14:20:00.000Z',
      },
      {
        id: 2,
        tour_id: 2,
        customer_name: 'Ayesha Siddiqui',
        rating: 5,
        comment:
          'Well-paced trip covering Babusar Top, Lulusar Lake, and Siri Paye. Our guide kept the group organized and explained jeep costs clearly upfront.',
        created_at: '2026-08-12T10:15:00.000Z',
      },
      {
        id: 3,
        tour_id: 3,
        customer_name: 'Bilal Qureshi',
        rating: 5,
        comment:
          'Great first winter hike! The guides stayed with slower hikers on the trail to Mushkpuri Top and the views above the clouds were worth every step.',
        created_at: '2026-02-08T18:45:00.000Z',
      },
      {
        id: 4,
        tour_id: 4,
        customer_name: 'Sana Tariq',
        rating: 4,
        comment:
          'Clean coaster, smooth pickup from Islamabad, and plenty of photo stops along the Pipeline Track before heading back on time.',
        created_at: '2026-03-02T16:10:00.000Z',
      },
    ],
    inquiries: [],
  };
}

let cachedState: DatabaseState | null = null;

function ensureDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function loadState(): DatabaseState {
  if (cachedState) {
    return cachedState;
  }
  ensureDir();
  if (!fs.existsSync(DATA_FILE)) {
    const seed = createSeedData();
    saveState(seed);
    return seed;
  }
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as DatabaseState;
    if (!parsed || !Array.isArray(parsed.tours)) {
      const seed = createSeedData();
      saveState(seed);
      return seed;
    }
    cachedState = parsed;
    return cachedState;
  } catch (error) {
    console.error('Failed to read local store, re-seeding:', error);
    const seed = createSeedData();
    saveState(seed);
    return seed;
  }
}

function saveState(state: DatabaseState): void {
  ensureDir();
  const tempPath = `${DATA_FILE}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(state, null, 2), 'utf-8');
  fs.renameSync(tempPath, DATA_FILE);
  cachedState = state;
}

export function getTours(filters?: { destination?: string; maxPrice?: number }) {
  const state = loadState();
  let list = state.tours.slice();

  if (filters?.destination && filters.destination.trim() && filters.destination.toLowerCase() !== 'all') {
    const needle = filters.destination.trim().toLowerCase();
    list = list.filter(
      (tour) =>
        tour.destination.toLowerCase().includes(needle) ||
        tour.region.toLowerCase().includes(needle) ||
        tour.title.toLowerCase().includes(needle),
    );
  }

  if (typeof filters?.maxPrice === 'number' && Number.isFinite(filters.maxPrice) && filters.maxPrice > 0) {
    list = list.filter((tour) => tour.price_per_person <= filters.maxPrice!);
  }

  return list.map((tour) => {
    const tourReviews = state.reviews.filter((r) => r.tour_id === tour.id);
    const avg =
      tourReviews.length > 0
        ? Math.round((tourReviews.reduce((sum, r) => sum + r.rating, 0) / tourReviews.length) * 10) / 10
        : 0;
    return {
      ...tour,
      average_rating: avg,
      review_count: tourReviews.length,
    };
  });
}

export function getTourByIdOrSlug(idOrSlug: string) {
  const state = loadState();
  const normalized = idOrSlug.trim().toLowerCase();
  const numericId = Number(normalized);

  const tour = state.tours.find(
    (t) =>
      (Number.isInteger(numericId) && numericId > 0 && t.id === numericId) ||
      t.slug.toLowerCase() === normalized,
  );

  if (!tour) {
    return null;
  }

  const itinerary_days = state.itinerary_days
    .filter((d) => d.tour_id === tour.id)
    .sort((a, b) => a.day_number - b.day_number);

  const reviews = state.reviews
    .filter((r) => r.tour_id === tour.id)
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .map((r) => ({
      ...r,
      tour_title: tour.title,
    }));

  const average_rating =
    reviews.length > 0
      ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10) / 10
      : 0;

  return {
    ...tour,
    average_rating,
    review_count: reviews.length,
    itinerary_days,
    reviews,
  };
}

export function getAllReviews() {
  const state = loadState();
  const tourMap = new Map(state.tours.map((t) => [t.id, t.title]));
  return state.reviews
    .slice()
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .map((r) => ({
      ...r,
      tour_title: tourMap.get(r.tour_id) || 'Paradise Tour',
    }));
}

export function createBooking(input: {
  tour_id: number;
  customer_name: string;
  phone: string;
  email: string;
  travelers: number;
  pickup_city: string;
  notes: string;
}) {
  const state = loadState();
  const tour = state.tours.find((t) => t.id === input.tour_id);
  if (!tour) {
    return null;
  }

  const nextId = state.bookings.length > 0 ? Math.max(...state.bookings.map((b) => b.id)) + 1 : 1;
  const randomDigits = String(1000 + Math.floor(Math.random() * 9000));
  const booking_ref = `PT-${new Date().getFullYear()}-${randomDigits}`;
  const estimated_total = tour.price_per_person * input.travelers;

  const booking: StoredBooking = {
    id: nextId,
    booking_ref,
    tour_id: input.tour_id,
    customer_name: input.customer_name,
    phone: input.phone,
    email: input.email,
    travelers: input.travelers,
    pickup_city: input.pickup_city,
    notes: input.notes,
    estimated_total,
    created_at: new Date().toISOString(),
  };

  state.bookings.push(booking);
  saveState(state);

  return { booking, tour };
}

export function createReview(input: {
  tour_id: number;
  customer_name: string;
  rating: number;
  comment: string;
}) {
  const state = loadState();
  const tour = state.tours.find((t) => t.id === input.tour_id);
  if (!tour) {
    return null;
  }

  const nextId = state.reviews.length > 0 ? Math.max(...state.reviews.map((r) => r.id)) + 1 : 1;
  const review: StoredReview = {
    id: nextId,
    tour_id: input.tour_id,
    customer_name: input.customer_name,
    rating: input.rating,
    comment: input.comment,
    created_at: new Date().toISOString(),
  };

  state.reviews.push(review);
  saveState(state);

  return {
    ...review,
    tour_title: tour.title,
  };
}

export function createInquiry(input: {
  name: string;
  email: string;
  phone: string;
  message: string;
}) {
  const state = loadState();
  const nextId = state.inquiries.length > 0 ? Math.max(...state.inquiries.map((i) => i.id)) + 1 : 1;
  const inquiry: StoredInquiry = {
    id: nextId,
    name: input.name,
    email: input.email,
    phone: input.phone,
    message: input.message,
    created_at: new Date().toISOString(),
  };

  state.inquiries.push(inquiry);
  saveState(state);

  return inquiry;
}
