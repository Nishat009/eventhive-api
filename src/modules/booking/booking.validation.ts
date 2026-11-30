import { z } from "zod";

export const bookTicketsSchema = z.object({
    event_id: z.coerce.number().int("must be a integer").positive("must be a positive"),
    tickets_booked:z.number().int("must be a integer").min(1,"must be atleast 1")
})
export const bookingIdParamSchema = z.object({
    id: z.coerce.number().int("must be a integer").positive("must be a positive"),
    // tickets_booked:z.number().int("must be a integer").min(1,"must be atleast 1")
})