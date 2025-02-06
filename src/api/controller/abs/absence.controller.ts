import { Prisma } from "@prisma/client";
import { Request, Response } from "express";
import { AbsenceService } from "@/api/services/abs/absence.service";

export class AbsenceController {
    constructor(private absenceService: AbsenceService) { }

    getAll = async (req: Request, res: Response) => {
        const allAbsences = await this.absenceService.findAll()
        res.status(200).json(allAbsences);
    }

    getById = async (req: Request, res: Response) => {
        const { id } = req.params
        const absenceFound = await this.absenceService.findById(id)
        if (!absenceFound) {
            res.status(404).json({ error: "Absence not found !" })
            return
        }
        res.status(200).json(absenceFound)
    }

    addAbsence = async (req: Request, res: Response) => {
        try {
            const newAbsence = req.body as Prisma.AbsenceCreateInput;
            const result = await this.absenceService.create(newAbsence);
            if (!result) {
                throw new Error("Error while creating absence");
            }

            res.status(201).json({ message: "Absence created !" });
        } catch (error) {
            console.error("Error while creating absence " + error);
            res.status(500).json({ error: error });
        }

    }

    deleteAbsence = async (req: Request, res: Response): Promise<void> => {
        try {
            const { id } = req.params;

            const deleted = await this.absenceService.delete(id);

            if (!deleted) {
                res.status(404).json({ error: "Failed to remove absence or absence not found" });
                return;
            }

            res.status(200).json({ message: "Absence removed successfully" });
        } catch (error) {
            console.error("Error removing absence:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    };

}

