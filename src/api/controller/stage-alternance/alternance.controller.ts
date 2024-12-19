import { JobOfferService } from "@/api/services/stag-alternance/jobOffer.service";
import { Prisma } from "@prisma/client";
import { Request, Response } from "express";
import { JobOfferService } from "@/api/services/stag-alternance/jobOffer.service";
import { Prisma } from "@prisma/client";
import { Request, Response } from "express";

export class AlternanceController {
    constructor(private jobOfferService: JobOfferService) { }

    getAll = async (req: Request, res: Response) => {
        res.status(200).json({ message: "Hello World !" });
    }

}
