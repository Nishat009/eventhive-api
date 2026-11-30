import { Router } from "express";
import { authenticate } from "../../middleware/auth.middleware";
import { validateRequest } from "../../middleware/validate.middleware";
import { bookingController } from "./booking.controller";
import { bookingIdParamSchema, bookTicketsSchema } from "./booking.validation";

export const bookingRoutes = Router();
// bookingRoutes.post("/")
bookingRoutes.post("/", authenticate,validateRequest({body: bookTicketsSchema}), bookingController.bookTickets)
bookingRoutes.get("/", authenticate,  bookingController.getUserBookings)
bookingRoutes.patch("/:id/cancel", authenticate, validateRequest({params: bookingIdParamSchema}), bookingController.cancelBooking)
