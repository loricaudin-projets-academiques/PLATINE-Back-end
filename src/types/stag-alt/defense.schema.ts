import { z } from "zod";

export const CreateDefenseSchema = z.object({
    job_id: z.string().uuid("Invalid job ID format"),
    tuteur_id: z.string().uuid("Invalid tuteur ID format"),
    candid_id: z.string().uuid("Invalid candidat ID format"),
    mentor: z.string().min(1, "Mentor name is required"),
    date: z.string().datetime("Invalid date format"),
    duration: z.number().min(1, "Duration must be at least 1 minute")
});

export const CreateDefenseRangeSchema = z.object({
    job_id: z.string().uuid("Invalid job ID format"),
});

export const CreateDisponibilitiesSchema = z.object({
    defense_range_id: z.string().uuid("Invalid defense range ID"),
    dates: z.array(z.string().datetime("Invalid date format")).min(1, "At least one date is required"),
    creator_id: z.string().uuid("Invalid creator ID")
});