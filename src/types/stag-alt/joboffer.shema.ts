import { z } from "zod";

export const JobOfferSchema = z.object({
    id_job_offer: z.string().nonempty("ID Job Offer is required"),
    company_id: z.string().min(1).nonempty("Company ID is required"),
    name: z.string().nonempty("Name is required"),
    description: z.string().nonempty("Description is required"),
    address: z.string().nonempty("Address is required"),
    status: z.string().nonempty("Status is required"),
    start_date: z.date(),
    type: z.string().nonempty("Type is required"),
    end_date: z.date(),
    created_by_user_id: z.string().nonempty("Created by User ID is required"),
});