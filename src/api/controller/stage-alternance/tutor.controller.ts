import { TutorService } from "@/api/services/stag-alternance/tutor.service";
import { Response } from "express";
import { Prisma } from "@prisma/client";
import { AuthenticatedRequest } from "@/types/auth.types";

export class TutorController {
    constructor(private tutorService: TutorService) {}

    createTutor = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
        try {
            const { user_id, location_preferences, max_students_preference } = req.body;

            const tutorData: Prisma.TutorUncheckedCreateInput = {
                user_id,
                location_preferences,
                max_students_preference,
                created_by_user_id: req.user.id_user,
                updated_by_user_id: req.user.id_user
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
}