import { Request, Response } from "express";

export class AuthController {
    constructor() {
    }

    Register = async (req: Request, res: Response): Promise<void> => {
        res.status(200).json({message: "Register works !"})
    }
}
