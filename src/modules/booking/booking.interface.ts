// import { number } from "zod";

export type BookingStatus ="confirmed"|"cancelled"

export interface IBooking {
    id:number;
    event_id:number;
    attendee_id:number;
    tickets_booked:number;
    total_price:string;
    status:BookingStatus;
    created_at:Date;
    updated_at:Date;
}
export interface IUserBooking{
    id: number;
    event:{
        id:number;
        title:string;
        date:Date;
        location: string;
    };
    tickets_booked:number;
    total_price:string;
    status:BookingStatus;
    created_at:Date
}

export interface BookingTicketPayload{
    tickets_booked:number;
    event_id:number;
}
export const BOOKING_COLUMNS = "id, event_id,attendee_id,tickets_booked,total_price,status,created_at,updated_at"