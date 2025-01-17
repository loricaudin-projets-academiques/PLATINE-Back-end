import {ModuleController} from '@/controller/grade/module.controller';
import {Router} from 'express';
import {EvaluationController} from '@/controller/grade/evaluation.controller';

export const createGradeRouter = (moduleController: ModuleController, evaluationController: EvaluationController) => {
    const router = Router();

    router.get("/module", moduleController.getAll)
    router.get("/module/:id", moduleController.getById)
    router.get("/module/user/:userId", moduleController.getModulesWithEvaluationCountByUserId)
    router.get("/evaluation", evaluationController.getAll)
    router.get("/evaluation/module/:moduleId", evaluationController.getEvaluationsByModuleId)
    router.get("/evaluation/:id", evaluationController.getById)
    router.post("/evaluation", evaluationController.create)
    router.put("/evaluation/:id/is-graded", evaluationController.updateEvalIsGraded)
    return router
}