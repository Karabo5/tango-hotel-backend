export interface Review {
  review_id?: number;
  name: string;
  rating: number;
  experience: string;
  room_id: number;
  created_at?: Date;
}
