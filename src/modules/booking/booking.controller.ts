import { Request, Response } from "express";
import { bookingService } from "./booking.service";
import { sendResponse } from "../../utils/sendResponse";

const bookTickets = async (req:Request, res: Response): Promise<void> =>{
    const data = await bookingService.bookTickets(req.body, req.user!);
    sendResponse(res, {
        statusCode:201,
        message: "ticket booked successfully",
        data
    });

}
const getUserBookings = async (req:Request, res: Response): Promise<void> =>{
    const data = await bookingService.getUserBookings(req.user!);
    sendResponse(res, {
        statusCode:200,
        message: "booking retrieve successfully",
        data
    });

}
const cancelBooking = async (req:Request, res: Response): Promise<void> =>{
    const data = await bookingService.cancelBooking(Number(req.params.id),req.user!);
    sendResponse(res, {
        statusCode:200,
        message: "booking retrieve successfully",
        data
    });

}

export const bookingController ={
    bookTickets,
    getUserBookings,
    cancelBooking
}