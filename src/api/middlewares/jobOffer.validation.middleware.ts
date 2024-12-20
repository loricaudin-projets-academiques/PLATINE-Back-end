import { JobOfferSchema, JobSchema } from "@/types/stag-alt/joboffer.shema";
import { NextFunction, Request, Response } from "express";
import { v4 as uuidv4, validate } from 'uuid';
import { ZodError } from "zod";


export const validateJobOfferGetByIdRequest = async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params
    if (!id || !validate(id)) {
        res.status(400).json({ error: "Id invalid !" })
        return
    }
    next();
};



export const validateJobOfferCreation = (req: Request, res: Response, next: NextFunction) => {

    try {
        JobOfferSchema.parse(req.body);
    } catch (error) {
        if (error instanceof ZodError) {
            const formattedErrors = error.errors.map(err => ({
                path: err.path.join('.'),
                message: err.message
            }));
            res.status(400).json({ errors: formattedErrors });
        } else {
            res.status(500).json({ error: "Error while parsing body request, " + error });
        }
        return;
    }

    next();
};

export const validateJobCreation = (req: Request, res: Response, next: NextFunction) => {

    try {
        JobSchema.parse(req.body);
    } catch (error) {
        if (error instanceof ZodError) {
            const formattedErrors = error.errors.map(err => ({
                path: err.path.join('.'),
                message: err.message
            }));
            res.status(400).json({ errors: formattedErrors });
        } else {
            res.status(500).json({ error: "Error while parsing body request, " + error });
        }
        return;
    }

    next();
};