import { NextFunction, Request, Response } from "express";
import { ERROR_MESSAGES } from "../../constants/error-message";

export function authorizationMiddleware(req: Request, res: Response, next: NextFunction) {
    const secretToken = process.env.PLATINE_API_KEY
    const clientToken = req.headers["authorization"]

    // if(!clientToken){
    //     res.status(403).json({
    //         error: ERROR_MESSAGES.AUTH.MISSING_TOKEN
    //     })
    //     return
    // }
    // if(clientToken !== `Bearer ${secretToken}`){
    //     res.status(403).json({
    //         error: ERROR_MESSAGES.AUTH.INVALID_TOKEN
    //     })
    //     return
    // }

    next()
}