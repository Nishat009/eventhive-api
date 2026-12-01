import z from "zod";

export const createEventSchema = z.object({
    title: z.string().trim().min(1, "Title is required").max(200, "Title must be at most 200 characters"),
    description: z.string().trim().min(1, "Description is required").max(500, "Description must be at most 500 characters"),
    category: z.string().trim().min(1, "Category is required").max(100, "Category must be at most 100 characters"),
    date:  z.union([z.iso.datetime(), z.iso.date()], { error: "Invalid date format" }),
    location: z.string().trim().min(1, "Location is required").max(200, "Location must be at most 200 characters"),
    total_seats: z.number().int("Total seats must be an integer").min(1, "Total seats must be at least 1"),
    price: z.number().min(0, "Price must be a positive number")
});

export const updateEventSchema = createEventSchema.partial().refine(
    (data)=> Object.keys(data).length>0,
    {message: "At least one field required"}
);

export const eventIdParamSchema = z.object({
    id: z.coerce.number().int("Must be an integer").positive("Must be a positive number"),
});

export const searchEventQuerySchema = z.object({
    search: z.string().optional()
});
