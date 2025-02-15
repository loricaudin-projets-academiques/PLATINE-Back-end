import { Offer_type } from "@prisma/client"

export interface CreateJobRequest {
    user_id: string
    company_id: string
    job_offer_id?: string
    tutor_id: string
    start_date: Date
    end_date: Date
    created_by_user_id: string
    updated_by_user_id: string
    job_offer?: {
        name: string
        description?: string
        address?: string
        status: "close"
        offer_type: Offer_type
        tags: []
        company_id: string
    }
    company?: {
        name: string
        description?: string
        address?: string
        tags: []
        naf_code: string
        company_admin_id: string;
        email: string;
        phone: string;
    }
}


export interface CreateJobOfferRequest {
    name: string
    description?: string
    address?: string
    status: string
    offer_type: Offer_type
    tags: []
    company_id?: string
    company?: {
        name: string
        description?: string
        address?: string
        tags: []
        naf_code: string
        company_admin_id: string;
        email: string;
        phone: string;
    }
}