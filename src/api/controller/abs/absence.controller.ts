import { Prisma } from "@prisma/client";
import { Request, Response } from "express";
import absenceService, { AbsenceService } from "@/api/services/abs/absence.service";
import { AuthService } from "@/api/services/auth/auth.service";
import { LessonAbsService } from "@/api/services/abs/lesson.services";
import { UserService } from "@/api/services/user/user.services";

export class AbsenceController {
    constructor(private absenceService: AbsenceService, private lessonService: LessonAbsService, private authService: AuthService, private userService: UserService) { }

    getAll = async (req: Request, res: Response) => {
        const allAbsences = await this.absenceService.findAll()
        res.status(200).json(allAbsences);
    }

    getById = async (req: Request, res: Response) => {
        let id_user = req.params.id;
        let semester_number = req.params.semester;
        const absenceFound = await this.absenceService.findByUserId(id_user,semester_number)
        if (!absenceFound) {
            res.status(404).json({ error: "Absence not found !" })
            return
        }
        res.status(200).json(absenceFound)
    }

    addAbsence = async (req: Request, res: Response) => {
        try {
            const id_lesson = req.body.id_lesson;
            const reason = req.body.reason;
            let id_user;
            if(req.params){
                id_user = req.params.id;
            } else {
                const user = await this.authService.fetchCurrentUser(req);
                id_user = user.id_user
            }
            console.log(id_user);
            const newAbsence: Prisma.AbsenceUncheckedCreateInput = {
                reason: reason,
                lesson_id: id_lesson,
                user_id: id_user,
                created_by_user_id: id_user,
                resource_id:"",
                summary_id:"",
            };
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
            console.log("au moins ça rentre");
            const user = await this.authService.fetchCurrentUser(req);
            const start_date = req.query.start_date as string;
            const end_date = req.query.end_date as string;
            console.log(user.id_user);
            console.log(start_date);
            const lessons = await this.lessonService.findByClassAndDate(user.id_group, new Date(start_date), new Date(end_date))
            res.status(200).json(lessons)
        } catch (error) {
            res.status(500).json({ error: (error as Error).message });
        }
    }

    getLessonAdmin = async (req: Request, res: Response) => {
        try {
            const id_user = req.params.id as string;
            const user = await this.userService.GetUser(id_user);
            const start_date = req.query.start_date as string;
            const end_date = req.query.end_date as string;
            console.log(id_user);
            console.log(start_date);
            console.log(end_date);
            const lessons = await this.lessonService.findByClassAndDate(user.id_group, new Date(start_date), new Date(end_date))
            res.status(200).json(lessons)
        } catch (error) {
            res.status(500).json({ error: (error as Error).message });
        }
    }

    getJustificatif = async (req: Request, res: Response) => {
        const { id } = req.params

        try {
            const pdfFile = await prisma.justification.findUnique({
                where: { id_justification: id },
            })

            if (!pdfFile) {
                res.status(404).json({ message: "PDF non trouvé" })
                return;
            }

            res.setHeader("Content-Type", "application/pdf")
            res.setHeader("Content-Disposition", `inline; filename="pdf justificatif"`)
            res.send(pdfFile.file)
        } catch (error) {
            console.error("Erreur lors de la récupération du PDF:", error)
            res.status(500).json({ message: "Erreur lors de la récupération du PDF" })
        }
    }

    addJustificatif = async (req: Request, res: Response) => {
        try {
            const { absence_id, content } = req.body;
            if (!content) {
                res.status(400).json({ message: "Le nom du fichier et le contenu sont requis." })
                return
            }
            const user = await this.authService.fetchCurrentUser(req);
            const newJustification = {
                file: Buffer.from(content),
                is_justified: false,
                student_id: user.id_user,
                absence_id: absence_id,
                created_date: new Date(),
                updated_date: new Date(),
                created_by_user_id: user.id_user,
            }
            const result = await this.absenceService.addJustificatif(newJustification as unknown as Prisma.JustificationCreateInput);
            if (result) {
                res.status(201).json({ 
                    message: 'PDF uploadé avec succès',
                });
                return
            }
          } catch (error) {
            console.error('Erreur lors de l\'upload:', error);
            res.status(500).json({ error: 'Erreur lors du traitement du fichier' });
          }
        };
    
    updateJustificatif = async (req: Request, res: Response) => {
        try {
            const { id_justification, status } = req.body;
            const result = await this.absenceService.updateJustificatif(id_justification, {is_justified: status});
            res.status(200).json('Modification de la justification');
        }
        catch (error) {
            console.error('Erreur lors de la modification:', error);
            res.status(500).json({ error: 'Erreur lors de la modification du status' });
          }
    }

}

