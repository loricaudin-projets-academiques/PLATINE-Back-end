import { Request, Response } from 'express';
import { EvaluationService } from '@/api/services/grade/evaluation.service';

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
        const {module_id, evaluation_date, name, created_by_user_id} = req.body;

        try {
            if(module_id && evaluation_date && name && created_by_user_id){
                let evaluationData = {
                    module_id, evaluation_date, name, created_by_user_id
                }
                const newEvaluation = await this.evaluationService.create(evaluationData);
                res.status(200).json(newEvaluation);
            }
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
}