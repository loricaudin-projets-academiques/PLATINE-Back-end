import prisma from "@/libs/prisma";
import { checkStringNotEmpty } from "@/utils/check";
import { Defense_Range, Prisma } from "@prisma/client";
import logger from "@/utils/logger";

/**
 * Interface representing the response for defense range operations
 */
interface DefenseRangeResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}

/**
 * Custom error class for defense range operations
 */
class DefenseRangeError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'DefenseRangeError';
    }
}

/**
 * Service class handling Defense Range related operations
 */
export class DefenseRangeService {
    /**
     * Finds a defense range by its ID with related data
     * @param id - The unique identifier of the defense range
     * @returns Promise containing the defense range data or null
     */
    async findById(id: string): Promise<DefenseRangeResponse<Defense_Range | null>> {
        try {
            if (!checkStringNotEmpty(id)) {
                logger.warn('Invalid defense range ID provided', { id });
                return { 
                    success: false, 
                    error: 'Invalid defense range ID' 
                };
            }

            const defenseRange = await prisma.defense_Range.findUnique({
                where: { defense_range_id: id },
                include: {
                    job: true,
                    tutor_disponibilities: {
                        orderBy: {
                            date: 'asc'
                        }
                    },
                    mentor_disponibilities: {
                        orderBy: {
                            date: 'asc'
                        }
                    },
                    created_by: {
                        select: {
                            identifier: true,
                            first_name: true,
                            last_name: true
                        }
                    },
                    updated_by: {
                        select: {
                            identifier: true,
                            first_name: true,
                            last_name: true
                        }
                    }
                }
            });

            if (!defenseRange) {
                logger.info('Defense range not found', { id });
                return { 
                    success: true, 
                    data: null 
                };
            }

            return {
                success: true,
                data: defenseRange
            };
        } catch (error) {
            logger.error('Error finding defense range by ID:', { error, id });
            return {
                success: false,
                error: 'Failed to retrieve defense range'
            };
        }
    }

    /**
     * Finds all defense ranges associated with a specific job
     * @param jobId - The unique identifier of the job
     * @returns Promise containing an array of defense ranges
     */
    async findByJobId(jobId: string): Promise<DefenseRangeResponse<Defense_Range[]>> {
        try {
            if (!checkStringNotEmpty(jobId)) {
                logger.warn('Invalid job ID provided', { jobId });
                return {
                    success: false,
                    error: 'Invalid job ID',
                    data: []
                };
            }

            const defenseRanges = await prisma.defense_Range.findMany({
                where: { job_id: jobId },
                include: {
                    tutor_disponibilities: {
                        orderBy: {
                            date: 'asc'
                        }
                    },
                    mentor_disponibilities: {
                        orderBy: {
                            date: 'asc'
                        }
                    },
                    job: {
                        include: {
                            user: true,
                            tutor: true
                        }
                    }
                },
                orderBy: {
                    created_date: 'desc'
                }
            });

            return {
                success: true,
                data: defenseRanges
            };
        } catch (error) {
            logger.error('Error finding defense ranges by job ID:', { error, jobId });
            return {
                success: false,
                error: 'Failed to retrieve defense ranges',
                data: []
            };
        }
    }

    /**
     * Creates a new defense range
     * @param defenseRange - The defense range data to create
     * @returns Promise indicating the success of the operation
     */
    async create(defenseRange: Prisma.Defense_RangeUncheckedCreateInput): Promise<DefenseRangeResponse<void>> {
        try {
            
            // Validation
            if (!defenseRange.job_id || !defenseRange.created_by_user_id) {
                logger.warn('Missing required fields in defense range creation', { defenseRange });
                return {
                    success: false,
                    error: 'Missing required fields'
                };
            }
            
            // Verify if job exists
            const job = await prisma.job.findUnique({
                where: { id_job: defenseRange.job_id }
            });
            
            if (!job) {
                logger.warn('Job not found for defense range creation', { jobId: defenseRange.job_id });
                return {
                    success: false,
                    error: 'Associated job not found'
                };
            }
            
            await prisma.$transaction(async (tx) => {
                await tx.defense_Range.create({ 
                    data: defenseRange 
                });
                
                // Log the creation for audit
                logger.info('Defense range created successfully', {
                    jobId: defenseRange.job_id,
                    createdBy: defenseRange.created_by_user_id
                });
            });
            
            return {
                success: true
            };
        } catch (error) {
            logger.error('Failed to create defense range', { error, defenseRange });
            return {
                success: false,
                error: 'Failed to create defense range'
            };
        }
    }

    /**
     * Updates an existing defense range
     * @param id - The unique identifier of the defense range
     * @param data - The data to update
     * @returns Promise indicating the success of the operation
     */
    async update(
        id: string, 
        data: Partial<Defense_Range>
    ): Promise<DefenseRangeResponse<void>> {
        if (!checkStringNotEmpty(id)) {
            logger.warn('Invalid defense range ID for update', { id });
            return {
                success: false,
                error: 'Invalid defense range ID'
            };
        }

        try {
            await prisma.$transaction(async (tx) => {
                // Check if defense range exists
                const existingRange = await tx.defense_Range.findUnique({
                    where: { defense_range_id: id }
                });

                if (!existingRange) {
                    throw new DefenseRangeError('Defense range not found');
                }

                // Perform update
                await tx.defense_Range.update({
                    where: { defense_range_id: id },
                    data: {
                        ...data,
                        updated_date: new Date()
                    }
                });

                logger.info('Defense range updated successfully', {
                    id,
                    updatedFields: Object.keys(data)
                });
            });

            return {
                success: true
            };
        } catch (error) {
            if (error instanceof DefenseRangeError) {
                logger.warn(error.message, { id });
                return {
                    success: false,
                    error: error.message
                };
            }

            logger.error('Failed to update defense range', { error, id, data });
            return {
                success: false,
                error: 'Failed to update defense range'
            };
        }
    }

    /**
     * Deletes a defense range and its associated data
     * @param id - The unique identifier of the defense range
     * @returns Promise indicating the success of the operation
     */
    async delete(id: string): Promise<DefenseRangeResponse<void>> {
        if (!checkStringNotEmpty(id)) {
            logger.warn('Invalid defense range ID for deletion', { id });
            return {
                success: false,
                error: 'Invalid defense range ID'
            };
        }

        try {
            await prisma.$transaction(async (tx) => {
                // Check if defense range exists
                const existingRange = await tx.defense_Range.findUnique({
                    where: { defense_range_id: id },
                    include: {
                        tutor_disponibilities: true,
                        mentor_disponibilities: true
                    }
                });

                if (!existingRange) {
                    throw new DefenseRangeError('Defense range not found');
                }

                // Delete associated disponibilities first
                await tx.tutor_Disponibility.deleteMany({
                    where: { defense_range_id: id }
                });

                await tx.mentor_Disponibility.deleteMany({
                    where: { defense_range_id: id }
                });

                // Delete the defense range
                await tx.defense_Range.delete({
                    where: { defense_range_id: id }
                });

                logger.info('Defense range and associated data deleted successfully', { id });
            });

            return {
                success: true
            };
        } catch (error) {
            if (error instanceof DefenseRangeError) {
                logger.warn(error.message, { id });
                return {
                    success: false,
                    error: error.message
                };
            }

            logger.error('Failed to delete defense range', { error, id });
            return {
                success: false,
                error: 'Failed to delete defense range'
            };
        }
    }

    /**
     * Validates if a defense range exists
     * @param id - The unique identifier of the defense range
     * @returns Promise indicating if the defense range exists
     */
    private async validateDefenseRangeExists(id: string): Promise<boolean> {
        try {
            const defenseRange = await prisma.defense_Range.findUnique({
                where: { defense_range_id: id }
            });
            return !!defenseRange;
        } catch (error) {
            logger.error('Error validating defense range existence', { error, id });
            return false;
        }
    }
}