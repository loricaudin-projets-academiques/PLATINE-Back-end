import { DefenseService } from "@/api/services/stag-alternance/defense.service";
import { Request, Response } from "express";
import { Prisma, Tutor, User } from "@prisma/client";
import { DefenseRangeService } from "@/api/services/stag-alternance/defenseRange.service";
import { TutorDisponibilityService } from "@/api/services/stag-alternance/tutorDisponibility.service";
import { MentorDisponibilityService } from "@/api/services/stag-alternance/mentorDisponibility.service";
import logger from "@/utils/logger";
import { DefenseSchedulerService } from "@/api/services/stag-alternance/defense-scheduler.service";
import { JobService } from "@/api/services/stag-alternance/job.service";
import { TutorService } from "@/api/services/stag-alternance/tutor.service";
import { z } from "zod";
import prisma from "@/libs/prisma";

const CreateDefenseSchema = z.object({
    job_id: z.string().uuid(),
    tutor_id: z.string().uuid(),
    candid_id: z.string().uuid(),
    mentor: z.string().min(1),
});

type TutorWithUser = Tutor & {
    user: User;
};

export class DefenseController {
    constructor(
        private defenseService: DefenseService,
        private defenseRangeService: DefenseRangeService,
        private tutorDisponibilityService: TutorDisponibilityService,
        private mentorDisponibilityService: MentorDisponibilityService,
        private defenseSchedulerService: DefenseSchedulerService,
        private jobService: JobService,
        private tutorService: TutorService
    ) { }


    getDefenseByJobId = async (req: Request, res: Response): Promise<void> => {
        try {    
            const job_id = req.params.job_id;
            if (!job_id) {
                logger.warn('No job ID provided');
                res.status(400).json({ error: "Job ID is required" });
                return;
            }
    
            const job = await this.jobService.findJobById(job_id);
            if (!job) {
                logger.info('Job not found:', { job_id });
                res.status(404).json({ error: "Job not found" });
                return;
            }
    
            const defense = await this.defenseService.findDefensesByJob(job_id);
            if (!defense) {
                logger.info('No defense found for job:', { job_id });
                res.status(404).json({ error: "No defense found for this job" });
                return;
            }
            res.status(200).json({
                success: true,
                data: defense
            });
    
        } catch (error) {
            // Log detailed error
            logger.error('Error fetching defense by job ID:', {
                error: error instanceof Error ? {
                    message: error.message,
                    stack: error.stack,
                    name: error.name
                } : error,
                job_id: req.params.job_id
            });
    
            res.status(500).json({
                success: false,
                error: "Internal server error",
                message: error instanceof Error ? error.message : "An error occurred while fetching the defense"
            });
        }
    };

    getDefenseById = async (req: Request, res: Response): Promise<void> => {
        try {
            const defense_id = req.params.defense_id;
            if (!defense_id) {
                logger.warn('No defense ID provided');
                res.status(400).json({ error: "Defense ID is required" });
                return;
            }
    
            const defense = await this.defenseService.findById(defense_id);
            if (!defense) {
                logger.info('Defense not found:', { defense_id });
                res.status(404).json({ error: "Defense not found" });
                return;
            }
    
            res.status(200).json({
                success: true,
                data: defense
            });
    
        } catch (error) {
            // Log detailed error
            logger.error('Error fetching defense by ID:', {
                error: error instanceof Error ? {
                    message: error.message,
                    stack: error.stack,
                    name: error.name
                } : error,
                defense_id: req.params.defense_id
            });
    
            res.status(500).json({
                success: false,
                error: "Internal server error",
                message: error instanceof Error ? error.message : "An error occurred while fetching the defense"
            });

        }
    }

    createDefense = async (req: Request, res: Response): Promise<void> => {
        try {
            // 1. Log de début
            logger.info('Starting defense creation:', { body: req.body });
    
            // 2. Vérification de l'authentification
            if (!req.user?.id_user) {
                logger.warn('Authentication failed - no user ID');
                res.status(401).json({ error: "User not authenticated" });
                return;
            }
    
            // 3. Validation des données d'entrée
            const validationResult = CreateDefenseSchema.safeParse(req.body);
            if (!validationResult.success) {
                logger.warn('Validation failed:', { errors: validationResult.error.errors });
                res.status(400).json({ 
                    error: "Invalid input data",
                    details: validationResult.error.errors 
                });
                return;
            }
    
            const { job_id, tutor_id, candid_id, mentor } = validationResult.data;
    
            // 4. Vérification de l'existence du job
            const job = await this.jobService.findJobById(job_id);
            logger.info('Job lookup result:', { job_id, found: !!job });
            if (!job) {
                res.status(404).json({ error: "Job not found" });
                return;
            }
    
            // 5. Vérification du candidat
            if (job.user_id !== candid_id) {
                logger.warn('Candidate mismatch:', { 
                    expected: job.user_id, 
                    received: candid_id 
                });
                res.status(400).json({ 
                    error: "Invalid candidate: must be the student associated with the job" 
                });
                return;
            }
    
            // 6. Vérification de l'existence du defense range
            const defenseRangeResponse = await this.defenseRangeService.findByJobId(job_id);
            logger.info('Defense range lookup result:', { 
                success: defenseRangeResponse.success,
                count: defenseRangeResponse.data?.length 
            });
    
            if (!defenseRangeResponse.success || !defenseRangeResponse.data?.length) {
                res.status(400).json({ 
                    error: "No defense range defined for this job" 
                });
                return;
            }
    
            // 7. Tentative de planification
            logger.info('Attempting to schedule defense...');
            const schedulingResult = await this.defenseSchedulerService.scheduleDefense(
                job_id,
                tutor_id,
                candid_id,
                mentor,
                req.user.id_user
            );
    
            if (!schedulingResult.success) {
                logger.warn('Scheduling failed:', { error: schedulingResult.error });
                res.status(400).json({ 
                    error: schedulingResult.error || "Could not find a suitable time slot for the defense",
                    details: "No common availability found between tutor and mentor"
                });
                return;
            }
    
            res.status(201).json({
                message: "Defense scheduled successfully",
                defense: {
                    scheduled_time: schedulingResult.availableSlot?.start,
                    duration: 60,
                    tutor: tutor_id,
                    candidate: candid_id,
                    mentor: mentor
                }
            });
    
        } catch (error) {
            // Log détaillé de l'erreur
            logger.error('Defense creation failed:', {
                error: error instanceof Error ? {
                    message: error.message,
                    stack: error.stack,
                    name: error.name
                } : error,
                body: req.body
            });
            
            res.status(500).json({ 
                error: "Internal server error",
                message: error instanceof Error ? error.message : "An error occurred while scheduling the defense"
            });
        }
    };

    getDefenseRangeByJobId = async (req: Request, res: Response): Promise<void> => {
        try {    
            const job_id = req.params.job_id;
            if (!job_id) {
                logger.warn('No job ID provided');
                res.status(400).json({ error: "Job ID is required" });
                return;
            }
    
            const job = await this.jobService.findJobById(job_id);
            if (!job) {
                logger.info('Job not found:', { job_id });
                res.status(404).json({ error: "Job not found" });
                return;
            }
    
            const defenseRange = await this.defenseRangeService.findByJobId(job_id);
            if (!defenseRange) {
                logger.info('No defense range found for job:', { job_id });
                res.status(404).json({ error: "No defense range found for this job" });
                return;
            }
            res.status(200).json({
                success: true,
                data: defenseRange
            });
    
        } catch (error) {
            // Log detailed error
            logger.error('Error fetching defense range by job ID:', {
                error: error instanceof Error ? {
                    message: error.message,
                    stack: error.stack,
                    name: error.name
                } : error,
                job_id: req.params.job_id
            });
    
            res.status(500).json({
                success: false,
                error: "Internal server error",
                message: error instanceof Error ? error.message : "An error occurred while fetching the defense"
            });
        }
    }
    createDefenseRange = async (req: Request, res: Response): Promise<void> => {
        try {
            if (!req.user?.id_user) {
                res.status(401).json({ error: "User not authenticated" });
                return;
            }

            const { job_id, start_date, end_date } = req.body;

            const defenseRangeData: Prisma.Defense_RangeUncheckedCreateInput = {
                job_id,
                
                start_date: new Date(start_date),
                end_date: new Date(end_date),
                created_by_user_id: req.user.id_user,
                // updated_by_user_id: req.user.id_user
            };

            console.log("Creating defense range with data:", defenseRangeData);
            
            const created = await this.defenseRangeService.create(defenseRangeData);
            
            if (!created) {
                res.status(400).json({ error: "Failed to create defense range" });
                return;
            }
            console.log('APAGNAN4')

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