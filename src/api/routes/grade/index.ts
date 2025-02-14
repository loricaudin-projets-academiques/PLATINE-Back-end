import {ModuleController} from '@/controller/grade/module.controller';
import {Router} from 'express';
import {EvaluationController} from '@/controller/grade/evaluation.controller';
import {ExtensionController} from  '@/controller/grade/extension.controller';
import {StudyReportController} from "@/controller/grade/studyReportController";

export const createGradeRouter = (
    moduleController: ModuleController,
    evaluationController: EvaluationController,
    extensionController: ExtensionController,
    studyReportController: StudyReportController,
    ) => {
    const router = Router();

    router.get("/module", moduleController.getAll)
    router.get("/module/:id", moduleController.getById)
    router.get("/module/user/:userId", moduleController.getModulesWithEvaluationCountByUserId)
    router.get("/evaluation", evaluationController.getAll)
    router.get("/evaluation/module/:moduleId", evaluationController.getEvaluationsByModuleId)
    router.get("/evaluation/:id", evaluationController.getById)
    router.post("/evaluation", evaluationController.create)
    router.put("/evaluation/:id/is-graded", evaluationController.updateEvalIsGraded)
    router.put("/evaluation/:id/new-grade-deadline", evaluationController.updateGradeDeadline)
    router.post("/extension", extensionController.createExtension)
    router.get("/extension", extensionController.getAll)
    router.put("/extension/:id/updateStatus", extensionController.updateStatus)
    router.post("/generateStudyReport", studyReportController.generateStudyReport)
    return router
}