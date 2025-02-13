import { ApplicationService } from "@/api/services/stag-alternance/application.service";
import { JobOfferService } from "@/api/services/stag-alternance/jobOffer.service";
import { Request, Response } from "express";

export class ApplicationController {
    constructor(private applicationService: ApplicationService) { }
    

}
