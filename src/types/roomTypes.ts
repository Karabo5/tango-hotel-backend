export type RoomType =
    | 'Standard Room'
    | 'Deluxe Room'
    | 'Executive Suite'
    | 'Presidential Suite'
    | 'Family Room'
    | 'Business Room';

export interface Room {
    room_id?: number;
    admin_id: number;
    room_number: string;
    room_type: RoomType;
    price_per_night: number;
    is_available?: boolean;
    capacity?: number;
    description?: string;
    created_at?: Date;
    updated_at?: Date;
}
