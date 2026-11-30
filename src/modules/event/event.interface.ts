export interface IEvent {
    id: number;
    title: string;
    description: string;
    category: string;
    date: Date;
    location: string;
    total_seats: number;
    available_seats: number;
    price: string;
    organizer_id: number;
    created_at: Date;
    updated_at: Date;
}

export interface IEventWithOrganizer{
    id: number;
    title: string;
    description: string;
    category: string;
    date: Date;
    location: string;
    total_seats: number;
    available_seats: number;
    price: string;
    organizer:{
        id: number;
        name: string;
        email: string;
    };
    created_at: Date;
    updated_at: Date;
}

export interface CreateEventPayload {
    title: string;
    description: string;
    category: string;
    date: string;
    location: string;
    total_seats: number;
    price: number;
}

export type UpdateEventPayload = Partial<CreateEventPayload>;

export const EVENT_COLUMNS= "id, title, description, category, date, location, total_seats, available_seats, price, organizer_id, created_at, updated_at";