import { z } from "zod";

const isoDateRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/;

export const DefenseCreateSchema = z.object({
    job_id: z.string(),
    tutor_id: z.string(),
    candid_id: z.string(),
    mentor: z.string(),
});

export const DefenseSchema = z.object({
    job_id: z.string(),
    tutor_id: z.string(),
    candid_id: z.string(),
    mentor: z.string(),
    date: z.date().optional(), // On le rend optionnel car il sera calculé
    duration: z.number().optional(), // On le rend optionnel car il aura une valeur par défaut
    created_by_user_id: z.string().optional(),
    updated_by_user_id: z.string().optional()
});

export const CreateDefenseSchema = z.object({
    job_id: z.string().uuid(),
    tutor_id: z.string().uuid(),
    candid_id: z.string().uuid(),
    mentor: z.string(),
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

export const CompleteDefenseSchema = z.object({
    job_id: z.string().uuid(),
    tutor_id: z.string().uuid(),
    candid_id: z.string().uuid(),
    mentor: z.string(),
    date: z.date(),
    duration: z.number(),
    created_by_user_id: z.string().uuid(),
    updated_by_user_id: z.string().uuid().optional()
});

export type CreateDefenseInput = z.infer<typeof CreateDefenseSchema>;
export type CompleteDefenseInput = z.infer<typeof CompleteDefenseSchema>;