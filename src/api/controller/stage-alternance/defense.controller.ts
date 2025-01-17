import { DefenseService } from "@/api/services/stag-alternance/defense.service";
import { Request, Response } from "express";
import { Prisma } from "@prisma/client";
import { DefenseRangeService } from "@/api/services/stag-alternance/defenseRange.service";
import { TutorDisponibilityService } from "@/api/services/stag-alternance/tutorDisponibility.service";
import { MentorDisponibilityService } from "@/api/services/stag-alternance/mentorDisponibility.service";
import { DefenseScheduler } from "@/utils/defenseScheduler";
import { z } from "zod";
import { DefenseCreateSchema } from "@/types/stag-alt/defense.schema";

export class DefenseController {
    constructor(
        private defenseService: DefenseService,
        private defenseRangeService: DefenseRangeService,
        private tutorDisponibilityService: TutorDisponibilityService,
        private mentorDisponibilityService: MentorDisponibilityService
    ) { }

    createDefense = async (req: Request, res: Response): Promise<void> => {
        try {
            /*if (!req.user?.id_user) {
                res.status(401).json({ error: "User not authenticated" });
                return;
            }*/

            const { job_id, tutor_id, candid_id, mentor } = req.body;

            const defenseRangeFound = await this.defenseRangeService.findByJobId(job_id);
            if (!defenseRangeFound || defenseRangeFound.length === 0) {
                res.status(400).json({ error: "There is no defense range for this defense!" });
                return;
            }

            // Trouver un créneau disponible
            const availableSlot = await this.defenseService.findAvailableSlot(
                defenseRangeFound[0],
                defenseRangeFound[0].tutor_disponibilities,
                defenseRangeFound[0].mentor_disponibilities
            );

            if (!availableSlot) {
                res.status(400).json({ error: "No common time slot found for the defense" });
                return;
            }

            const defenseData: Prisma.DefenseUncheckedCreateInput = {
                job_id,
                tutor_id,
                candid_id,
                mentor,
                date: availableSlot,
                duration: 60, // durée fixe d'une heure
                // created_by_user_id: req.user.id_user,
                // updated_by_user_id: req.user.id_user
            };

            // Créer la défense
            const createdDefense = await this.defenseService.create(defenseData);

            if (!createdDefense) {
                res.status(400).json({ error: "Failed to create defense" });
                return;
            }

            res.status(201).json({
                message: "Defense created successfully",
                defense: createdDefense
            });
        } catch (error) {
            console.error("Error creating defense:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    };

    createDefenseRange = async (req: Request, res: Response): Promise<void> => {
        try {
            const { job_id, start_date, end_date } = req.body;
            const userId = (req.user as any)?.id_user;

            /*
            if (!userId) {
                res.status(401).json({ error: "User not authenticated" });
                return;
            }
                */

            console.log(job_id)
            const defenseRangeData: Prisma.Defense_RangeUncheckedCreateInput = {
                job_id: job_id,
                created_by_user_id: userId,
                updated_by_user_id: userId,
                end_date: end_date,
                start_date: start_date
            };

            const created = await this.defenseRangeService.create(defenseRangeData);

            if (!created) {
                res.status(400).json({ error: "Failed to create defense range" });
                return;
            }

            res.status(201).json({ message: "Defense range created successfully" });
        } catch (error) {
            console.error("Error creating defense range:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    };

    createTutorDisponibilities = async (req: Request, res: Response): Promise<void> => {
        try {
            const { defense_range_id, dates, creator_id } = req.body;
            const userId = (req.user as any)?.id_user;

            if (!userId) {
                res.status(401).json({ error: "User not authenticated" });
                return;
            }

            let success = true;

            for (const date of dates) {
                const disponibilityData: Prisma.Tutor_DisponibilityUncheckedCreateInput = {
                    defense_range_id,
                    date: new Date(date),
                    creator_id: creator_id || userId
                };

                const created = await this.tutorDisponibilityService.create(disponibilityData);
                if (!created) {
                    success = false;
                    break;
                }
            }

            if (!success) {
                res.status(400).json({ error: "Failed to create some tutor disponibilities" });
                return;
            }

            res.status(201).json({ message: "Tutor disponibilities created successfully" });
        } catch (error) {
            console.error("Error creating tutor disponibilities:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    };

    createMentorDisponibilities = async (req: Request, res: Response): Promise<void> => {
        try {
            const { defense_range_id, dates, creator_id } = req.body;
            const userId = (req.user as any)?.id_user;

            if (!userId) {
                res.status(401).json({ error: "User not authenticated" });
                return;
            }

            let success = true;

            for (const date of dates) {
                const disponibilityData: Prisma.Mentor_DisponibilityUncheckedCreateInput = {
                    defense_range_id,
                    date: new Date(date),
                    creator_id: creator_id || userId
                };

                const created = await this.mentorDisponibilityService.create(disponibilityData);
                if (!created) {
                    success = false;
                    break;
                }
            }

            if (!success) {
                res.status(400).json({ error: "Failed to create some mentor disponibilities" });
                return;
            }

            res.status(201).json({ message: "Mentor disponibilities created successfully" });
        } catch (error) {
            console.error("Error creating mentor disponibilities:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    };
}