getEvaluationByModuleId(moduleId: string): Promise<Evaluation[]> {
    return prisma.evaluation.findMany({
        where: {
            module_id: moduleId
        }
    });
}