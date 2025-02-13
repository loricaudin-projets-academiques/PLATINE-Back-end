import prisma from "@/libs/prisma"

export class ModuleService {
    async GetByParam(code: string) {

        try {
            const module = await prisma.module.findFirst({
                where: {
                    code: code
                }
            })
            return module
        }
        catch (error) {
            throw error
        }
    }
}