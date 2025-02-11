import { Prisma } from "@prisma/client";
import { Request, Response } from "express";
import absenceService, { AbsenceService } from "@/api/services/abs/absence.service";
import { AuthService } from "@/api/services/auth/auth.service";
import { LessonAbsService } from "@/api/services/abs/lesson.services";

export class AbsenceController {
    constructor(private absenceService: AbsenceService, private lessonService: LessonAbsService, private authService: AuthService) { }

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
            const newAbsence = req.body as Prisma.AbsenceUncheckedCreateInput;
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

    getLesson = async (req: Request, res: Response) => {
        try {
            const user = await this.authService.fetchCurrentUser(req);
            const { start_date, end_date } = req.body;
            const lessons = await this.lessonService.findByClassAndDate(user.class_id, new Date(start_date), new Date(end_date))
            res.status(200).json(lessons)
        } catch (error) {
            res.status(500).json({ error: (error as Error).message });
        }
    }

    getJustificatif = async (req: Request, res: Response) => {
        try {
            const user = await this.authService.fetchCurrentUser(req);
            const { start_date, end_date } = req.body;
            const lessons = await this.lessonService.findByClassAndDate(user.class_id, new Date(start_date), new Date(end_date))
            res.status(200).json(lessons)
        } catch (error) {
            res.status(500).json({ error: (error as Error).message });
        }
    }

    addJustificatif = async (req: Request, res: Response) => {
        try {
            if (!req.body) {
              res.status(400).json({ error: 'Aucun fichier fourni' });
              return;
            }
        
            const user = await this.authService.fetchCurrentUser(req);
            const newJustification = {
                file: req.body.buffer,
                is_justified: false,
                student_id: user.user_id,
                absence_id: req.body.absence_id,
                created_date: new Date(),
                updated_date: new Date(),
                created_by_user_id: user.user_id,
            }
            const result = await this.absenceService.addJustificatif(newJustification as unknown as Prisma.JustificationCreateInput);
            if (result) {
                
            }
            res.status(201).json({ 
              message: 'PDF uploadé avec succès',
            });
          } catch (error) {
            console.error('Erreur lors de l\'upload:', error);
            res.status(500).json({ error: 'Erreur lors du traitement du fichier' });
          }
        };

}

