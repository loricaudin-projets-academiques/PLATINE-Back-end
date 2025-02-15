import { z } from "zod";
import { companyCreateSchema } from "./company.schema";
import { ContactSchema } from "./contact.schema";

const OfferTypeEnum = z.enum(["internship", "apprenticeship"]);

// date ISO-8601 (YYYY-MM-DDTHH:mm:ss.sssZ) or date only (YYYY-MM-DD)
const isoDateRegex = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d{3})?Z)?$/;
const errorDateMessage = "Invalid date, expected ISO-8601 format (YYYY-MM-DDTHH:mm:ss.sssZ) or date only (YYYY-MM-DD)";

const parseToISO = (dateStr: string) => 
  dateStr.match(/^\d{4}-\d{2}-\d{2}$/) ? `${dateStr}T00:00:00.000Z` : dateStr;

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
    name: z.string(),
    description: z.string(),
    company_id: z.string().optional(),
    address: z.string(),
    status: z.string(),
    type: OfferTypeEnum,
    start_date: z
        .string()
        .regex(isoDateRegex, errorDateMessage)
        .transform(parseToISO),
    end_date: z
        .string()
        .regex(isoDateRegex, errorDateMessage)
        .transform(parseToISO),
    tags: z.union([JobOfferCreateTagsInput, z.array(z.string())]).optional(),
    created_by_user_id: z.string(),
    updated_by_user_id: z.union([z.string(), z.null()]).optional(),
    applications: ApplicationUncheckedCreateNestedManyWithoutJobOfferInput.optional(),
    jobs: JobUncheckedCreateNestedManyWithoutJobOfferInput.optional(),
    contacts: z.array(ContactSchema).optional(),
});


export const JobSchema = z.object({
    id_job: z.string().optional(),
    user_id: z.string().nonempty("User ID is required"),
    company_id: z.string().optional(),
    description: z.string(),
    job_offer_id: z.string().optional(),
    tutor_id: z.string().nonempty("Tutor ID is required").optional(),
    start_date: z
        .string()
        .regex(isoDateRegex, errorDateMessage)
        .transform(parseToISO),
    end_date: z
        .string()
        .regex(isoDateRegex, errorDateMessage)
        .transform(parseToISO),
    created_date: z
        .string()
        .regex(isoDateRegex, errorDateMessage)
        .transform(parseToISO)
        .optional(),
    updated_date: z
        .string()
        .regex(isoDateRegex, errorDateMessage)
        .transform(parseToISO)
        .optional(),
    created_by_user_id: z.string().nonempty("Created By User ID is required"),
    updated_by_user_id: z.union([z.string(), z.null()]).optional(),
    defenses: z.array(z.any()).optional(),
    defense_ranges: z.array(z.any()).optional(),
});


export const JobOfferInputSchema = z
  .object({
    job_offer_id: z.string().optional(),
    job_offer: JobOfferSchema.optional(),
  })
  .refine((data) => (data.job_offer_id !== undefined) !== (data.job_offer !== undefined), {
    message: "You must provide either 'job_offer_id' or 'job_offer', but not both or neither.",
    path: [],
  })

export const CompanyInputSchema = z
  .object({
    company_id: z.string().optional(),
    company: companyCreateSchema.optional(),
  })
  .refine((data) => (data.company_id !== undefined) !== (data.company !== undefined), {
    message: "You must provide either 'company_id' or 'company', but not both or neither.",
    path: [],
  })