import { z } from "zod";

export const CreateTutorSchema = z.object({
    user_id: z.string().uuid("Invalid user ID format"),
    location_preferences: z.array(z.string().regex(/^\d{5}$/, "Invalid postal code format")),
    max_students_preference: z.number().min(1, "Must accept at least one student").max(50, "Cannot exceed 50 students"),
});