import { NextFunction, Request, Response } from "express";
import { v4 as uuidv4, validate } from 'uuid';

export const validateJobOfferGetByIdRequest = async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params
    if(!id || !validate(id)){
        res.status(400).json({error: "Id invalid !"})
        return
    }
    next();
  };
  