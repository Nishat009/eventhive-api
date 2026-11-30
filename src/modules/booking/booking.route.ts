import { Router } from "express";
import { authenticate } from "../../middleware/auth.middleware";
import { validateRequest } from "../../middleware/validate.middleware";
import { bookingController } from "./booking.controller";
import { bookID, bookTicket } from "./booking.validation";

export const bookingRoutes = Router();
bookingRoutes.post("/")
bookingRoutes.post("/", authenticate,validateRequest({body: bookTicket}), bookingController.bookTicket)
bookingRoutes.get("/", authenticate,  bookingController.getBookings)
bookingRoutes.delete("/:id/cancel", authenticate, validateRequest({params: bookID}), bookingController.cancelBookings)
