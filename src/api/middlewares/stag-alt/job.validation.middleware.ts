
import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { JobSchema, JobOfferInputSchema, CompanyInputSchema } from '@/types/stag-alt/job.shema';

export const validateJobCreation = (req: Request, res: Response, next: NextFunction) => {
    try {
        JobSchema.parse(req.body);
        JobOfferInputSchema.parse(req.body);
        CompanyInputSchema.parse(req.body);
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