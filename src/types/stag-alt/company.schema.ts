import { z } from "zod";

export const statusEnum = z.enum(["RH", "TUTOR", "DIRECTOR", "CTO"]);

export const contactSchema = z.object({
    email: z.string().email().optional(),
    phone: z.string().optional(),
    name: z.string(),
    archived: z.boolean().optional(),
    company_id: z.string(),
    created_by_user_id: z.string(),
    status: statusEnum.optional(),
});

export const companyCreateSchema = z.object({
    name: z.string(),
    address: z.string().optional(),
    company_admin_id: z.string().optional(),
    naf_code: z.string(),
    created_by_user_id: z.string(),
    contacts: z.array(contactSchema).optional(),
});

