import { Request, Response } from "express";
import { sendResponse } from "../../utils/sendResponse";
import { eventService } from "./event.service";

// import { createEvent } from './event.validation';
const createEvent = async (req:Request, res: Response):Promise<void>=>{
    const data = await eventService.createEvent(req.body, req.user!.id);
    sendResponse(res, {
        statusCode:201,
        message: "Event created successfully",
        data,
    })

}
const getAllEvent = async (req:Request, res: Response):Promise<void>=>{
    const search = (req.query.search as string) ??"";
   const data = await eventService.getAllEvents(search);
   sendResponse (res,{
     statusCode:200,
        message: "Event retrived successfully",
        data,
   })
}
const getEventById = async (req:Request, res: Response):Promise<void>=>{
    const data = await eventService.getEventByID(Number (req.params.id));
   sendResponse (res,{
     statusCode:200,
        message: "Event retrived successfully",
        data,
   })
}

const updateEvent = async (req:Request, res: Response):Promise<void>=>{
    const data = await eventService.updateEvent(Number (req.params.id), req.body, req.user!);
   sendResponse (res,{
     statusCode:200,
        message: "Event updated successfully",
        data,
   })
}
const deleteEvent = async (req:Request, res: Response):Promise<void>=>{
    const data = await eventService.deleteEvent(Number (req.params.id), req.user!);
   sendResponse (res,{
     statusCode:200,
        message: "Event deleted successfully",
        data,
   })
}

export const eventController ={
    createEvent,
    getAllEvent,
    getEventById,
    updateEvent,
    deleteEvent
}
