import { z } from "zod";

const OfferTypeEnum = z.enum(["internship", "alternation"]);

// date ISO-8601 (YYYY-MM-DDTHH:mm:ss.sssZ)
const isoDateRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/;

const JobOfferCreateTagsInput = z.object({
    set: z.array(z.string()).optional(),
});

const ApplicationUncheckedCreateNestedManyWithoutJobOfferInput = z.object({
    connect: z.array(z.object({ id_application: z.string() })).optional(),
});

const JobUncheckedCreateNestedManyWithoutJobOfferInput = z.object({
    connect: z.array(z.object({ id_job: z.string() })).optional(),
});


export const JobOfferSchema = z.object({
    company_id: z.string(),
    name: z.string(),
    description: z.string(),
    address: z.string(),
    status: z.string(),
    type: OfferTypeEnum,
    start_date: z
        .string()
        .regex(isoDateRegex, "Invalid updated date format, expected ISO-8601 format (YYYY-MM-DDTHH:mm:ss.sssZ)"),
    end_date: z
        .string()
        .regex(isoDateRegex, "Invalid updated date format, expected ISO-8601 format (YYYY-MM-DDTHH:mm:ss.sssZ)"),
    tags: z.union([JobOfferCreateTagsInput, z.array(z.string())]).optional(),
    created_by_user_id: z.string(),
    updated_by_user_id: z.union([z.string(), z.null()]).optional(),
    applications: ApplicationUncheckedCreateNestedManyWithoutJobOfferInput.optional(),
    jobs: JobUncheckedCreateNestedManyWithoutJobOfferInput.optional(),
});


