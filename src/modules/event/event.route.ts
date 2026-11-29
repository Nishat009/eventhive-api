import { Router } from "express";
import { authenticate, authorize } from "../../middleware/auth.middleware";
import { validateRequest } from "../../middleware/validate.middleware";
import { createEvent, eventId, searchEvent, updateEvent } from "./event.validation";
import { eventController } from "./event.controller";

export const eventRoutes = Router()

eventRoutes.post("/", authenticate, authorize("organizer"),validateRequest({body: createEvent}), eventController.createEvent)
eventRoutes.get("/", validateRequest({query: searchEvent}), eventController.getAllEvent)
eventRoutes.get("/:id",validateRequest({params: eventId}), eventController.getEventById)
eventRoutes.patch("/", authenticate, authorize("organizer"),validateRequest({params: eventId,body: updateEvent}), eventController.updateEvent)
eventRoutes.delete("/:id", authenticate, validateRequest({params: eventId}), eventController.deleteEvent)




