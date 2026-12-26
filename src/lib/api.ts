/**
 * Thin fetch API helpers connecting the Paradise Tours UI to the Express backend.
 */

import type {
  BookingPayload,
  BookingResponse,
  InquiryPayload,
  InquiryResponse,
  Review,
  ReviewPayload,
  Tour,
  TourDetail,
} from '../types.ts';

async function parseJson<T>(response: Response): Promise<T> {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const errorMessage =
      typeof data?.error === 'string' ? data.error : `Request failed (${response.status})`;
    throw new Error(errorMessage);
  }
  return data as T;
}

export async function fetchTours(filters?: {
  destination?: string;
  maxPrice?: number;
}): Promise<Tour[]> {
  const params = new URLSearchParams();
  if (filters?.destination && filters.destination !== 'All') {
    params.set('destination', filters.destination);
  }
  if (typeof filters?.maxPrice === 'number' && filters.maxPrice > 0) {
    params.set('maxPrice', String(filters.maxPrice));
  }
  const query = params.toString();
  const res = await fetch(`/api/tours${query ? `?${query}` : ''}`);
  const data = await parseJson<{ tours: Tour[] }>(res);
  return data.tours;
}

export async function fetchTourDetail(idOrSlug: string | number): Promise<TourDetail> {
  const res = await fetch(`/api/tours/${encodeURIComponent(String(idOrSlug))}`);
  return parseJson<TourDetail>(res);
}

export async function fetchReviews(): Promise<Review[]> {
  const res = await fetch('/api/reviews');
  const data = await parseJson<{ reviews: Review[] }>(res);
  return data.reviews;
}

export async function submitBooking(payload: BookingPayload): Promise<BookingResponse> {
  const res = await fetch('/api/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseJson<BookingResponse>(res);
}

export async function submitReview(payload: ReviewPayload): Promise<Review> {
  const res = await fetch('/api/reviews', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await parseJson<{ success: boolean; review: Review }>(res);
  return data.review;
}

export async function submitInquiry(payload: InquiryPayload): Promise<InquiryResponse> {
  const res = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseJson<InquiryResponse>(res);
}
