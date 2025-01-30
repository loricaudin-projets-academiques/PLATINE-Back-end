import { z } from "zod";

export const StatusCompany = z.enum(["RH", "TUTOR", "DIRECTOR", "CTO", "OTHER"]);

export const ContactSchema = z.object({
  contact_id: z.string().uuid(),
  name: z.string(),
  email: z.string().email().nullable().optional(),
  phone: z.string().nullable().optional(),
  archived: z.boolean().default(false),
  status: StatusCompany.default("OTHER"),
  company_id: z.string(),
});