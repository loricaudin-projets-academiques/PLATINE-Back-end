import { CreateTutorSchema } from "@/types/stag-alt/tutor.schema";
import { validate } from "uuid";
import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

export const validateTutorCreation = (req: Request, res: Response, next: NextFunction) => {
    try {
        CreateTutorSchema.parse(req.body);
        next();
    } catch (error) {
        if (error instanceof ZodError) {
            const formattedErrors = error.errors.map(err => ({
                path: err.path.join('.'),
                message: err.message
            }));
            res.status(400).json({ errors: formattedErrors });
            return;
        }
        res.status(500).json({ error: "Error while parsing request body" });
    }
};