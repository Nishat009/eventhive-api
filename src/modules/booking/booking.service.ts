import { AppError } from "../../utils/AppError";
import { AuthPayload } from "../auth/auth.interface";
import { eventRepository } from "../event/event.repository";
import { BookingTicketPayload, IBooking, IUserBooking } from "./booking.interface";
import { bookingRepository } from "./booking.repository";

const bookTickets = async(payload: BookingTicketPayload, user:AuthPayload): Promise<IBooking> =>{
    const {event_id, tickets_booked}= payload;
    const event =await eventRepository.findEventById(event_id);
    if(!event){
        throw new AppError(404,"event not found")
    }
    if(event.organizer_id === user.id){
        throw new AppError(403,"you can't book ticket for you own event")
    }
    if(new Date(event.date) <= new Date()){
        throw new AppError(400,"event date has already passed")

    }
    if(event.available_seats < tickets_booked){
        throw new AppError(400,"insufficient event seat")
    }
    const booking = await bookingRepository.createBooking({
        event_id,
        attendee_id:user.id,
        tickets_booked,

    })
    if(!booking){
        throw new AppError(400,"insufficient event seat")
    }
    return booking;
}
 const getUserBookings = async( user:AuthPayload): Promise<IUserBooking[]> =>{
    return bookingRepository.findBookingsByAttendeeId(Number(user.id));
 };
 const cancelBooking = async(id:number, user:AuthPayload): Promise<IBooking> =>{
    // const {event_id, tickets_booked}= payload;
    const booking =await bookingRepository.findBookingById(id);
    if(!booking){
        throw new AppError(404,"booking not found")
    }
    if(booking.attendee_id !== Number(user.id)){
        throw new AppError(403,"This booking belongs to another user")
    }
    if(booking.status === "cancelled"){
        throw new AppError(409,"booking is already cancelled")

    }
   
    const event = await eventRepository.findEventById(
       booking.event_id)
    if(!event){
        throw new AppError(404,"event not found")
    }
     if(new Date(event.date) <= new Date()){
        throw new AppError(400,"event date has already passed")

    }
    const cancelledBooking = await bookingRepository.cancelBooking(id)
    if(!cancelledBooking){
        throw new AppError(409,"book is cancelled") 
    }
    return cancelledBooking;
}

export const bookingService ={
bookTickets,
getUserBookings,
cancelBooking
}