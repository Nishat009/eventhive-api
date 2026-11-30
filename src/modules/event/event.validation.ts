import z from "zod";

export const createEventSchema = z.object({
    title: z.string().max(200,  "Title is required"),
    description: z.string().max(500, "Description is required"),
    category: z.string().max(100, "Category is required"),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
    location: z.string().max(200, "Location is required"),
    total_seats: z.number().min(0, "Total seats must be a positive number"),
    price: z.number().min(0, "Price must be a positive number")
});

export const updateEventSchema = z.object({
    title: z.string().max(200,  "Title is required").optional(),
    description: z.string().max(500, "Description is required").optional(),
    category: z.string().max(100, "Category is required").optional(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format").optional(),
    location: z.string().max(200, "Location is required").optional(),
    total_seats: z.number().min(0, "Total seats must be a positive number").optional(),
    price: z.number().min(0, "Price must be a positive number").optional()
});

export const eventIdParamSchema = z.object({
    id: z.coerce.number().int("Must be an integer").positive("Must be a positive number"),
});

export const searchEventQuerySchema = z.object({
    search: z.string().optional()
});