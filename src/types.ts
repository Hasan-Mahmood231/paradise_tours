/**
 * Shared TypeScript interfaces for Paradise Tours.
 * Used by the frontend API client and React components.
 */

export interface ItineraryDay {
  id: number;
  tour_id: number;
  day_number: number;
  label: string;
  title: string;
  details: string;
}

export interface Review {
  id: number;
  tour_id: number;
  tour_title?: string;
  customer_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface PickupTime {
  city: string;
  time: string;
}

export interface Tour {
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
  pickup_times: PickupTime[];
  inclusions: string[];
  exclusions: string[];
  important_notes: string[];
  departure_dates: string;
  whatsapp_contact: string;
  average_rating?: number;
  review_count?: number;
}

export interface TourDetail extends Tour {
  itinerary_days: ItineraryDay[];
  reviews: Review[];
}

export interface BookingPayload {
  tour_id: number;
  customer_name: string;
  phone: string;
  email: string;
  travelers: number;
  pickup_city: string;
  notes?: string;
}

export interface BookingResponse {
  success: boolean;
  booking_ref: string;
  estimated_total: number;
  email_sent: boolean;
  message: string;
  booking: {
    id: number;
    booking_ref: string;
    tour_id: number;
    tour_title: string;
    customer_name: string;
    travelers: number;
    pickup_city: string;
    estimated_total: number;
    created_at: string;
  };
}

export interface ReviewPayload {
  tour_id: number;
  customer_name: string;
  rating: number;
  comment: string;
}

export interface InquiryPayload {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface InquiryResponse {
  success: boolean;
  email_sent: boolean;
  message: string;
  inquiry_id: number;
}
