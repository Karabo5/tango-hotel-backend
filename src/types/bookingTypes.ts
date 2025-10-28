export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";

export interface Booking {
  id: string;
  room_id: number;
  room_name: string;
  room_image: string | null;
  full_name: string;
  phone: string;
  email: string;
  check_in: string;
  check_out: string;
  nights?: number;
  total_price: number;
  created_at?: string;
}

export interface NewBooking {
  room_id: number;
  room_name: string;
  room_image?: string | null;
  full_name: string;
  phone: string;
  email: string;
  check_in: string;
  check_out: string;
  total_price: number;
  nights?: number;
}
