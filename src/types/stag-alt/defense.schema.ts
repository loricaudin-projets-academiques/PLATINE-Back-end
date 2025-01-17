import { z } from "zod";

// date ISO-8601 (YYYY-MM-DDTHH:mm:ss.sssZ)
const isoDateRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/;

export const CreateDefenseSchema = z.object({
    job_id: z.string().uuid(),
    tutor_id: z.string().uuid(),
    candid_id: z.string().uuid(),
    mentor: z.string(),
    date: z.string().regex(isoDateRegex, "Invalid date format, expected ISO-8601 format (YYYY-MM-DDTHH:mm:ss.sssZ)"),
    duration: z.number().positive(),
    created_by_user_id: z.string().uuid(),
    updated_by_user_id: z.string().uuid().optional()
});

export const CreateDefenseRangeSchema = z.object({
    job_id: z.string().uuid(),
    start_date: z.string().regex(isoDateRegex, "Invalid start date format, expected ISO-8601 format (YYYY-MM-DDTHH:mm:ss.sssZ)"),
    end_date: z.string().regex(isoDateRegex, "Invalid end date format, expected ISO-8601 format (YYYY-MM-DDTHH:mm:ss.sssZ)")
});

const DisponibilitySchema = z.object({
    date: z.string().regex(isoDateRegex, "Invalid date format, expected ISO-8601 format (YYYY-MM-DDTHH:mm:ss.sssZ)"),
    creator_id: z.string().uuid()
});

export const CreateDisponibilitiesSchema = z.object({
    defense_range_id: z.string().uuid(),
    tutor_disponibilities: z.array(DisponibilitySchema),
    mentor_disponibilities: z.array(DisponibilitySchema)
});

export type CreateDefenseRequest = z.infer<typeof CreateDefenseSchema>;
export type CreateDefenseRangeRequest = z.infer<typeof CreateDefenseRangeSchema>;
export type CreateDisponibilitiesRequest = z.infer<typeof CreateDisponibilitiesSchema>;