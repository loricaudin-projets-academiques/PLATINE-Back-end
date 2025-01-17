import { CreateDefenseSchema, CreateDefenseRangeSchema, CreateDisponibilitiesSchema } from "@/types/stag-alt/defense.schema";
import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

export const validateDefenseCreation = (req: Request, res: Response, next: NextFunction) => {
    try {
        CreateDefenseSchema.parse(req.body);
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

export const validateDefenseRangeCreation = (req: Request, res: Response, next: NextFunction) => {
    try {
        CreateDefenseRangeSchema.parse(req.body);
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

export const validateDisponibilitiesCreation = (req: Request, res: Response, next: NextFunction) => {
    try {
        CreateDisponibilitiesSchema.parse(req.body);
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