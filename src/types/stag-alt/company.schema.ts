import { z } from "zod";

export const companyCreateSchema = z.object({
    name: z.string(), 
    description: z.string().optional(), 
    address: z.string().optional(), 
    status: z.literal("close"),
    tags: z.array(z.string()).min(0), 
    company_admin_id: z.string(),
    naf_code: z.string(),
    email: z.string().email(),
    phone: z.string(), 
    created_by_user_id: z.string(),
});