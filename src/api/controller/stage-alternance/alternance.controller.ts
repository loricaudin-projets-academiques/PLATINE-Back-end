import { JobOfferService } from "@/api/services/stag-alternance/jobOffer.service"
import { Request, Response } from "express"

export class AlternanceController {
    constructor(private jobOfferService: JobOfferService) { }

    async getAll(req: Request, res: Response) {
        res.status(200).json({ message: "Hello World !" })
    }

}
