import prisma from '@/libs/prisma';
import { evaludationCreateSchema } from '../../../types/grade/evaluationCreate.shema';
import logger from '@/utils/logger';

export class EvaluationService {

    async findAll(): Promise<any[]> {
        try {
            const evaluations = await prisma.evaluation.findMany();
            return evaluations;
        } catch (error) {
            logger.error('Error finding evaluations:', error);
            return [];
        }
    }

    async findById(id: string): Promise<any> {
        if (!id) {
            return null;
        }

        try {
            const evaluation = await prisma.evaluation.findUnique({
                where: { id_evaluation: id }
            });

            return evaluation;
        } catch (error) {
            logger.error('Error finding evaluation by id:', {error, id});
            return null;
        }
    }

    async findByModuleId(moduleId: string): Promise<any[]> {
        if (!moduleId) {
            return [];
        }

        try {
            const evaluations = await prisma.evaluation.findMany({
                where: { module_id: moduleId }
            });

            return evaluations;
        } catch (error) {
            logger.error('Error finding evaluations by module id:', { error, moduleId });
            return [];
        }
    }

    async create(evaluationData: evaludationCreateSchema): Promise<any> {
        if (!evaluationData) {
            return null;
        }

        if(!evaluationData?.user_id){
            console.log("---No user if while creating an evaluation!")
        }
        // Devmod to 
        if(!evaluationData?.created_by_user_id) evaluationData.created_by_user_id = evaluationData?.user_id 

        try {
            const evaluationDate = new Date(evaluationData.evaluation_date);
            evaluationData.grade_deadline = new Date(evaluationDate.getTime() + 3 * 7 * 24 * 60 * 60 * 1000); // Add 3 weeks

            const newEvaluation = await prisma.evaluation.create({
                data: {
                    module_id: evaluationData?.moduleId,
                    name: evaluationData?.newEvaluationName,
                    created_by_user_id: evaluationData?.created_by_user_id,
                    evaluation_date: evaluationData?.evaluation_date,
                    grade_deadline: evaluationData?.grade_deadline
                }
            });

            return newEvaluation;
        } catch (error) {
            logger.error('Error creating evaluation:', {error, evaluationData});
            return null;
        }
    }

    async updateEvaluationIsGraded(id_evaluation: string, is_graded: boolean): Promise<any> {
        if (!id_evaluation) {
            return false;
        }

        try {
            let newEval = await prisma.evaluation.update({
                where: { id_evaluation: id_evaluation },
                data: { is_graded: is_graded }
            });

            return newEval;
        } catch (error) {
            logger.error('Error updating evaluation is graded:', { error, id_evaluation, is_graded });
            return null;
        }
    }

    async updateEvaluationGradeDeadline(id_evaluation: string, newGradeDeadlineChange: string): Promise<any> {
        if (!id_evaluation || !newGradeDeadlineChange.trim()) {
            return null;
        }

        try {
            const updatedEvaluation = await prisma.evaluation.update({
                where: { id_evaluation: id_evaluation },
                data: { grade_deadline: new Date(newGradeDeadlineChange) }
            });
            return updatedEvaluation;
        } catch (error) {
            logger.error('Error updating evaluation grade deadline:', { error, id_evaluation, newGradeDeadlineChange });
            return null;
        }
    }
}