import { JobOfferSchema } from "@/types/stag-alt/joboffer.shema";
import { JobOfferSchema } from "@/types/stag-alt/joboffer.shema";
import { NextFunction, Request, Response } from "express";
import { v4 as uuidv4, validate } from 'uuid';


export const validateJobOfferGetByIdRequest = async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params
    if (!id || !validate(id)) {
        res.status(400).json({ error: "Id invalid !" })
    if (!id || !validate(id)) {
        res.status(400).json({ error: "Id invalid !" })
        return
    }
    next();
};



export const validateCreateOffer = (req: Request, res: Response, next: NextFunction) => {

    try {
        JobOfferSchema.parse(req.body);
    } catch (error) {
        res.status(403).json({ error: "Error while parsing body request" });
        return;
    }

    next();
};