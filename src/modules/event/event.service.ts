
import { AppError } from "../../utils/AppError";
import { AuthPayload } from "../auth/auth.interface";
import { CreateEventPayload, IEvent, IEventWithOrganizer, UpdateEventPayload } from "./event.interface";
import { eventRepository } from "./event.repository";

const createEvent = async(
    payload: CreateEventPayload,
    organizer_id: number,
): Promise<IEvent> =>{
    return eventRepository.createEvent({...payload, organizer_id})

}

const getAllEvents = async (search: string): Promise<IEvent[]> =>{
    const finalSearch = search.trim()
    return eventRepository.findAllEvents(finalSearch)

}
const getEventById = async (id: number): Promise<IEventWithOrganizer> =>{
    const event  = await eventRepository.findEventWithOrganizerById(id)
    if(!event){
        throw new AppError(404, "Event not found");
    }
    return event
}

const updateEvent = async(
    id:number,
    payload: UpdateEventPayload,
    user: AuthPayload,
): Promise<IEvent> =>{
   const event  = await eventRepository.findEventById(id)
  if(!event){
        throw new AppError(404, "Event not found");
    }
     if(event.organizer_id !== user.id){
        throw new AppError(403, "You are not the owner");
    }
    let available_seats:number|undefined;
     if(payload.total_seats !== undefined){
       const sold  = await eventRepository.getConfirmedTicketsSold(id);
       const new_total_seats = payload.total_seats;
       available_seats = new_total_seats - sold;
       if(available_seats < 0){
         throw new AppError(400, "total seat can't be 0");
       }
    }
    return eventRepository.updateEvent(id, payload, available_seats)
}

const deleteEvent = async(
    id:number,
    user: AuthPayload,
): Promise<void> =>{
   const event  = await eventRepository.findEventById(id)
  if(!event){
        throw new AppError(404, "Event not found");
    }
     if(event.organizer_id !== user.id){
        throw new AppError(403, "You are not the owner");
    }
   const hasBooking  = await eventRepository.hasConfirmedBookings(id)
   if(hasBooking){
    throw new AppError(400, "Can't delete event if it has booking event");
   }
    await eventRepository.deleteEvent(id)
}

export const eventService = {
    createEvent,
    getAllEvents,
    getEventById,
    updateEvent,
    deleteEvent

}