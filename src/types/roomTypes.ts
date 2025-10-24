export interface Room {
  id: number;
  name: string;
  type: string;
  price: number;
  status: 'available' | 'occupied' | 'maintenance';
  capacity: number;
  description?: string;
  amenities?: string;
  image?: string;
  created_at?: string;
}

export interface NewRoom {
  name: string;
  type: string;
  price: number;
  status: 'available' | 'occupied' | 'maintenance';
  capacity: number;
  description?: string;
  amenities?: string;
  image?: string;
}
