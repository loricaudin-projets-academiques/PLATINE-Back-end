"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TutorService = void 0;
const prisma_1 = __importDefault(require("@/libs/prisma"));
const check_1 = require("@/utils/check");
const logger_1 = __importDefault(require("@/utils/logger"));
class TutorService {
    async findById(id) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return null;
        return await prisma_1.default.tutor.findUnique({
            where: { id_tutor: id },
            include: {
                user: true,
                jobs: true
            }
        });
    }
    async findByUserId(userId) {
        if (!(0, check_1.checkStringNotEmpty)(userId))
            return null;
        return await prisma_1.default.tutor.findFirst({
            where: { user_id: userId },
            include: {
                jobs: true
            }
        });
    }
    async create(tutor) {
        try {
            await prisma_1.default.tutor.create({ data: tutor });
            logger_1.default.info('Tutor created successfully');
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to create tutor', { error });
            return false;
        }
    }
    async update(id, data) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return false;
        try {
            await prisma_1.default.tutor.update({
                where: { id_tutor: id },
                data: {
                    ...data,
                    updated_date: new Date()
                }
            });
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to update tutor', { error });
            return false;
        }
    }
    async delete(id) {
        if (!(0, check_1.checkStringNotEmpty)(id))
            return false;
        try {
            await prisma_1.default.tutor.delete({
                where: { id_tutor: id }
            });
            logger_1.default.info('Tutor deleted successfully');
            return true;
        }
        catch (error) {
            logger_1.default.error('Failed to delete tutor', { error });
            return false;
        }
    }
    async findByLocationPreference(location) {
        return await prisma_1.default.tutor.findMany({
            where: {
                location_preferences: {
                    has: location
                }
            },
            include: {
                user: true
            }
        });
    }
    async findAvailableTutors(maxStudents) {
        return await prisma_1.default.tutor.findMany({
            where: {
                max_students_preference: {
                    gte: maxStudents
                }
            },
            include: {
                user: true,
                jobs: true
            }
        });
    }
}
exports.TutorService = TutorService;
exports.default = new TutorService();
