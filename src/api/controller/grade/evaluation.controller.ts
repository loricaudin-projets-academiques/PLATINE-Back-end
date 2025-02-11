import { EvaluationService } from '@/api/services/grade/evaluation.service';
import { evaludationCreateSchema } from '@/types/grade/evaluationCreate.shema';
import { Request, Response } from 'express';

export class EvaluationController {
    constructor(private evaluationService: EvaluationService) {}

    getAll = async (req: Request, res: Response) => {
        const allEvaluations = await this.evaluationService.findAll();
        res.status(200).json(allEvaluations);
    }

    getById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const evaluationFound = await this.evaluationService.findById(id);

        if (!evaluationFound) {
            res.status(404).json({ error: 'Evaluation not found' });
            return;
        }

        res.status(200).json(evaluationFound);
    }

    getEvaluationsByModuleId = async (req: Request, res: Response) => {
        const { moduleId } = req.params;

        try {
            const evaluations = await this.evaluationService.findByModuleId(moduleId);
            res.status(200).json(evaluations);
        } catch (error) {
            res.status(500).json({ error: 'Failed to retrieve evaluations' });
        }
    }

    create = async (req: Request, res: Response) => {
        const evaluationData: evaludationCreateSchema = req.body;


        try {
            if(!evaluationData.evaluation_date || !evaluationData?.moduleId.trim() || !evaluationData?.newEvaluationName.trim() ){
                res.status(400).json({error: "Missing on /more Evaluation info  : moduleId, evaluation_date, newEvaluationName "});
            }
            const newEvaluation = await this.evaluationService.create(evaluationData);
            res.status(200).json(newEvaluation);
        } catch (error) {
            res.status(500).json({ error: 'Failed to create evaluation' });
        }
    }

    updateEvalIsGraded = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { isGraded } = req.body;

        try {
            const updatedEvaluation = await this.evaluationService.updateEvaluationIsGraded(id, isGraded);
            res.status(200).json(updatedEvaluation);
        } catch (error) {
            res.status(500).json({ error: 'Failed to update evaluation' });
        }
    }

    updateGradeDeadline = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { newGradeDeadlineChange } = req.body;
        

        try {
            const updatedEvaluation = await this.evaluationService.updateEvaluationGradeDeadline(id, newGradeDeadlineChange);
            res.status(200).json(updatedEvaluation);
        } catch (error) {
            res.status(500).json({ error: 'Failed to update evaluation' });
        }
    }
}