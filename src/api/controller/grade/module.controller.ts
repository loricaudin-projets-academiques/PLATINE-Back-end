import { Request, Response } from 'express';
import { ModuleService } from '@/api/services/grade/module.service';

export class ModuleController {
    constructor(private moduleService: ModuleService) { }

    getAll = async (req: Request, res: Response) => {
        const allModules = await this.moduleService.findAll();
        res.status(200).json(allModules);
    }

    getById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const moduleFound = await this.moduleService.findById(id);

        if (!moduleFound) {
            res.status(404).json({ error: 'Module not found' });
            return;
        }

        res.status(200).json(moduleFound);
    }

    getModulesWithEvaluationCountByUserId = async (req: Request, res: Response) => {
        const userId = req.params.userId;

        try {
            const modules = await this.moduleService.findByUserIdWithEvaluationCount(userId);
            res.status(200).json(modules);
        } catch (error) {
            res.status(500).json({ error: 'Failed to retrieve modules with evaluation count' });
        }
    };
}
