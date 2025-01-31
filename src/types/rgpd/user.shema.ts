import { z } from 'zod';

export const UserDeleteFormSchema = z.object({
    firstName: z.string(),
    lastName: z.string(),
    numEtu: z.string(),
    email: z.string(),
    whyDelete: z.string(),
    confirmDelete: z.boolean(),
});