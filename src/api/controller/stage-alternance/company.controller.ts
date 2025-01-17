import { CompanyService } from "@/api/services/stag-alternance/company.service";
import { Request, Response } from "express";

export class CompanyController {
    constructor(private companyService: CompanyService) { }

    getAll = async (req: Request, res: Response) => {
        const allJobsOffers = await this.companyService.findAll()
        res.status(200).json(allJobsOffers);
    }

    getById = async (req: Request, res: Response) => {
        const { id } = req.params
        const jobOfferFound = await this.companyService.findById(id)
        if (!jobOfferFound) {
            res.status(404).json({ error: "Company not found !" })
            return
        }
        res.status(200).json(jobOfferFound)
    }

    blacklist = async (req: Request, res: Response) => {
        const { id } = req.params
        const blacklisted = await this.companyService.blackListCompany(id)
        if(!blacklisted){
            res.status(400).json({error: 'Cannot blacklist'})
            return
        }
        res.status(200).json({success: true})
    }

    unblacklist = async (req: Request, res: Response) => {
        const { id } = req.params
        const unblacklisted = await this.companyService.unblackListCompany(id)
        if(!unblacklisted){
            res.status(400).json({error: 'Cannot unblacklist'})
            return
        }
        res.status(200).json({success: true})
    } 
}
