import { DefenseService } from "./defense.service";
import logger from "@/utils/logger";
import { Defense_Range, Mentor_Disponibility, Prisma, Tutor_Disponibility } from "@prisma/client";
import prisma from "@/libs/prisma";

interface TimeSlot {
    start: Date;
    end: Date;
}

type DefenseRangeWithDisponibilities = Defense_Range & {
    tutor_disponibilities: Tutor_Disponibility[];
    mentor_disponibilities: Mentor_Disponibility[];
};

interface SchedulingResult {
    success: boolean;
    availableSlot?: TimeSlot;
    error?: string;
}

export class DefenseSchedulerService {
    constructor(
        private defenseService: DefenseService,
    ) { }

    /**
     * Récupère les disponibilités complètes pour un defense range
     */
    private async getDefenseRangeAvailabilities(defenseRangeId: string): Promise<DefenseRangeWithDisponibilities | null> {
        try {
            return await prisma.defense_Range.findUnique({
                where: {
                    defense_range_id: defenseRangeId
                },
                include: {
                    tutor_disponibilities: true,
                    mentor_disponibilities: true
                }
            });
        } catch (error) {
            logger.error('Error fetching defense range availabilities:', error);
            return null;
        }
    }

    /**
     * Trouve un créneau disponible pour une soutenance
     */
    private async findAvailableTimeSlot(
        defenseRangeId: string,
        tutorId: string,
        duration: number = 60 // durée en minutes
    ): Promise<SchedulingResult> {
        try {
            const defenseRangeWithAvailabilities = await this.getDefenseRangeAvailabilities(defenseRangeId);

            if (!defenseRangeWithAvailabilities) {
                return {
                    success: false,
                    error: "Defense range or availabilities not found"
                };
            }

            // Filtrer les disponibilités du tuteur
            const tutorAvailabilities = defenseRangeWithAvailabilities.tutor_disponibilities
                .filter(disp => disp.creator_id === tutorId);

            const mentorAvailabilities = defenseRangeWithAvailabilities.mentor_disponibilities;

            // Convertir les disponibilités en créneaux horaires
            const tutorSlots = this.convertToTimeSlots(tutorAvailabilities);
            const mentorSlots = this.convertToTimeSlots(mentorAvailabilities);

            // Trouver les créneaux communs
            const commonSlots = this.findCommonTimeSlots(tutorSlots, mentorSlots, duration);

            if (commonSlots.length === 0) {
                return {
                    success: false,
                    error: "No common available time slot found"
                };
            }

            return {
                success: true,
                availableSlot: commonSlots[0]
            };
        } catch (error) {
            logger.error('Error finding available time slot:', error);
            return {
                success: false,
                error: "Failed to find available time slot"
            };
        }
    }

    /**
     * Convertit les disponibilités en créneaux horaires
     */
    private convertToTimeSlots(availabilities: Array<Tutor_Disponibility | Mentor_Disponibility>): TimeSlot[] {
        return availabilities.map(availability => ({
            start: availability.date,
            end: new Date(availability.date.getTime() + 60 * 60 * 1000) // +1 heure
        }));
    }

    /**
     * Trouve les créneaux communs entre deux ensembles de disponibilités
     */
    private findCommonTimeSlots(
        slots1: TimeSlot[],
        slots2: TimeSlot[],
        duration: number
    ): TimeSlot[] {
        const commonSlots: TimeSlot[] = [];

        for (const slot1 of slots1) {
            for (const slot2 of slots2) {
                const start = new Date(Math.max(slot1.start.getTime(), slot2.start.getTime()));
                const end = new Date(Math.min(slot1.end.getTime(), slot2.end.getTime()));

                // Vérifier si le créneau est assez long pour la durée requise
                if (end.getTime() - start.getTime() >= duration * 60 * 1000) {
                    commonSlots.push({ start, end });
                }
            }
        }

        return commonSlots.sort((a, b) => a.start.getTime() - b.start.getTime());
    }

    /**
     * Crée une soutenance si un créneau est disponible
     */
    async scheduleDefense(
        jobId: string,
        tutorId: string,
        candidId: string,
        mentor: string,
        createdByUserId: string
    ): Promise<SchedulingResult> {
        try {
            // Log des paramètres d'entrée
            logger.info('Attempting to schedule defense:', {
                jobId,
                tutorId,
                candidId,
                mentor,
                createdByUserId
            });

            // Récupérer les defense ranges pour ce job
            const defenseRanges = await prisma.defense_Range.findMany({
                where: { job_id: jobId },
                include: {
                    tutor_disponibilities: true,
                    mentor_disponibilities: true
                }
            });

            // Log des defense ranges trouvés
            logger.info('Found defense ranges:', {
                count: defenseRanges.length,
                ranges: defenseRanges
            });

            if (!defenseRanges.length) {
                return {
                    success: false,
                    error: "No defense range found for this job"
                };
            }

            // Pour chaque defense range, essayer de trouver un créneau
            for (const range of defenseRanges) {
                const timeSlot = await this.findAvailableTimeSlot(
                    range.defense_range_id,
                    tutorId
                );

                // Log du résultat de la recherche de créneau
                logger.info('Time slot search result:', {
                    defenseRangeId: range.defense_range_id,
                    timeSlotResult: timeSlot
                });

                if (timeSlot.success && timeSlot.availableSlot) {
                    // Log des données de création de la soutenance
                    const defenseData: Prisma.DefenseUncheckedCreateInput = {
                        job_id: jobId,
                        tutor_id: tutorId,
                        candid_id: candidId,
                        mentor: mentor,
                        date: timeSlot.availableSlot.start,
                        duration: 60,
                        created_by_user_id: createdByUserId,
                        updated_by_user_id: createdByUserId
                    };

                    logger.info('Attempting to create defense with data:', defenseData);

                    const result = await this.defenseService.create(defenseData);

                    if (result) {
                        return {
                            success: true,
                            availableSlot: timeSlot.availableSlot
                        };
                    }
                }
            }

            return {
                success: false,
                error: "No available time slot found in any defense range"
            };
        } catch (error) {
            logger.error('Error scheduling defense:', {
                error,
                jobId,
                tutorId,
                candidId,
                mentor
            });
            return {
                success: false,
                error: "Failed to schedule defense"
            };
        }
    }

    // Préparation pour les futures évolutions
    private async checkCandidateAvailability(
        candidId: string,
        timeSlot: TimeSlot
    ): Promise<boolean> {
        // À implémenter dans le futur
        return true;
    }
}
