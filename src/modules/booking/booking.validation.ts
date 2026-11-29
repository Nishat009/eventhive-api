import { z } from "zod";

export const bookTicket = z.object({
    event_id: z.number().int("must be a integer").positive("must be a positive"),
    tickets_booked:z.number().int("must be a integer").min(1,"must be atleast 1")
})
export const bookID = z.object({
    id: z.number().int("must be a integer").positive("must be a positive"),
    // tickets_booked:z.number().int("must be a integer").min(1,"must be atleast 1")
})