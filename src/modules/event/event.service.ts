// import { createEvent } from './event.validation';

import { AppError } from "../../utils/appError";
import { AuthPayload } from "../auth/auth.interface";
import { CreateEventPayload, IEvent, IEventWithOrganizer, UpdateEventPayload } from "./event.interface";
import { eventRepository } from "./event.repository";

const createEvent = async(
    payload: CreateEventPayload,
    organizer_id: string,
): Promise<IEvent> =>{
    return eventRepository.createEvent({...payload, organizer_id})

}

const getAllEvents = async (search: string): Promise<IEvent[]> =>{
    const finalSearch = search.trim()
    return eventRepository.findEvent(finalSearch)

}
const getEventByID = async (id: number): Promise<IEventWithOrganizer> =>{
    const event  = await eventRepository.findEventByOrganizerId(id)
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
    let available_seat:number|undefined;
     if(payload.total_seats !== undefined){
       const soldTicket  = await eventRepository.getConfirmedTicket(id);
       const new_seat = payload.total_seats;
       available_seat = new_seat - soldTicket;
       if(available_seat < 0){
         throw new AppError(400, "total seat can't be 0");
       }
    }
    return eventRepository.updateEvent(id, payload, available_seat)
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
   const hasBooking  = await eventRepository.hasConfirmBooking(id)
   if(hasBooking){
    throw new AppError(400, "Can't delete event if it has booking event");
   }
    await eventRepository.deleteEvent(id)
}

export const eventService = {
    createEvent,
    getAllEvents,
    getEventByID,
    updateEvent,
    deleteEvent

}