import { TutorService } from "@/api/services/stag-alternance/tutor.service";
import { JobService } from "@/api/services/stag-alternance/job.service";
import { Request, Response } from "express";
import { Prisma } from "@prisma/client";

export class TutorController {
    constructor(private tutorService: TutorService, private jobService: JobService) {}

    getTutorById = async (req: Request, res: Response): Promise<void> => {
        try {
            const { id } = req.params;

            const tutor = await this.tutorService.findById(id);

            if (!tutor) {
                res.status(404).json({ error: "Tutor not found" });
                return;
            }

            res.status(200).json(tutor);
        } catch (error) {
            console.error("Error fetching tutor:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    };

    getTutorByUserId = async (req: Request, res: Response): Promise<void> => {
        try {
            const { id } = req.params;
            

            const tutor = await this.tutorService.findByUserId(id);
            
            if (!tutor) {
                res.status(404).json({ error: "Tutor not found" });
                return;
            }

            res.status(200).json(tutor);
        } catch (error) {
            console.error("Error fetching tutor:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    }

    createTutor = async (req: Request, res: Response): Promise<void> => {
        try {
            const { user_id, location_preferences, max_students_preference } = req.body;
            const creatorId = req.user?.id_user;

            if (!creatorId) {
                res.status(401).json({ error: "User not authenticated" });
                return;
            }

            const tutorData: Prisma.TutorUncheckedCreateInput = {
                user_id,
                location_preferences,
                max_students_preference,
                created_by_user_id: creatorId,
                updated_by_user_id: creatorId,
            };

            const created = await this.tutorService.create(tutorData);

            if (!created) {
                res.status(400).json({ error: "Failed to create tutor" });
                return;
            }

            res.status(201).json({ message: "Tutor created successfully" });
        } catch (error) {
            console.error("Error creating tutor:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    };

    removeTutor = async (req: Request, res: Response): Promise<void> => {
        try {
            const { id } = req.params;

            const deleted = await this.tutorService.delete(id);

            if (!deleted) {
                res.status(404).json({ error: "Failed to remove tutor or tutor not found" });
                return;
            }

            res.status(200).json({ message: "Tutor removed successfully" });
        } catch (error) {
            console.error("Error removing tutor:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    };

    addTutorToAJob = async (req: Request, res: Response): Promise<void> => {
        try {
            const { job_id, tutor_id } = req.body;
    
            if (!job_id || !tutor_id) {
                res.status(400).json({ error: "jobId and tutorId are required" });
                return;
            }
    
            var job = await this.jobService.findJobById(job_id);
            if (!job) {
                res.status(404).json({ error: "Job not found" });
                return;
            }
    
            var tutor = await this.tutorService.findById(tutor_id);
            if (!tutor) {
                res.status(404).json({ error: "Tutor not found" });
                return;
            }
    
            var result = await this.jobService.updateJob(job_id, { tutor_id: tutor_id });
            if (!result) {
                res.status(500).json({ error: "Failed to add tutor to job" });
                return;
            }
    
            res.status(200).json({ message: "Tutor added to job successfully" });
        } catch (error) {
            console.error("Error adding tutor to job:", error);
            if (!res.headersSent) {
                res.status(500).json({ error: "Internal server error" });
            }
        }
    };
    

    getAvailableTutors = async (req: Request, res: Response): Promise<void> => {
        try {            
            const availbleTutors = await this.tutorService.findAvailableTutors(1)
            
            if (!availbleTutors) {
                res.status(404).json({ error: "Failed to get tutors" });
                return;
            }

            res.status(200).json(availbleTutors);
        } catch (error) {
            console.error("Error getting tutors:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    };
}
