export interface Room {
  id?: number;
  name: string;
  type: 'Standard' | 'Deluxe' | 'Suite' | 'Presidential';
  price: number;
  status: 'available' | 'occupied' | 'maintenance';
  capacity: number;
  description?: string;
  amenities?: string;
  image?: string;
}
