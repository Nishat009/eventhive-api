import { AppError } from "../../utils/AppError";
import { AuthPayload } from "../auth/auth.interface";
import { eventRepository } from "../event/event.repository";
import { BookingTicketPayload, IBooking, IUserBooking } from "./booking.interface";
import { bookingRepository } from "./booking.repository";

const bookTickets = async(payload: BookingTicketPayload, user:AuthPayload): Promise<IBooking> =>{
    const {event_id, tickets_booked}= payload;
    const event =await eventRepository.findEventById(event_id);
    if(!event){
        throw new AppError(404,"Event not found")
    }
    if(event.organizer_id === user.id){
        throw new AppError(403,"You cannot book tickets for your own event")
    }
    if(new Date(event.date) <= new Date()){
        throw new AppError(400,"Cannot book tickets for an event that has already passed")

    }
    if(event.available_seats < tickets_booked){
        throw new AppError(400,"Insufficient available seats for this event")
    }
    const booking = await bookingRepository.createBooking({
        event_id,
        attendee_id:user.id,
        tickets_booked,

    })
    if(!booking){
        throw new AppError(400,"Insufficient available seats for this event")
    }
    return booking;
}
 const getUserBookings = async( user:AuthPayload): Promise<IUserBooking[]> =>{
    return bookingRepository.findBookingsByAttendeeId(user.id);
 };
 const cancelBooking = async(id:number, user:AuthPayload): Promise<IBooking> =>{
    const booking =await bookingRepository.findBookingById(id);
    if(!booking){
        throw new AppError(404,"Booking not found")
    }
    if(booking.attendee_id !== user.id){
        throw new AppError(403,"This booking belongs to another user")
    }
    if(booking.status === "cancelled"){
        throw new AppError(409,"Booking is already cancelled")

    }
   
    const event = await eventRepository.findEventById(
       booking.event_id)
    if(!event){
        throw new AppError(404,"Event not found")
    }
     if(new Date(event.date) <= new Date()){
        throw new AppError(400,"Cannot cancel a booking for an event that has already passed")

    }
    const cancelledBooking = await bookingRepository.cancelBooking(id)
    if(!cancelledBooking){
        throw new AppError(409,"Booking is already cancelled") 
    }
    return cancelledBooking;
}

export const bookingService ={
bookTickets,
getUserBookings,
cancelBooking
}