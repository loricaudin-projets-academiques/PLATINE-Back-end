import prisma from "@/libs/prisma"

export class ModuleService {
    async GetByParam(code: string, semester: number) {

        try {
            const module = await prisma.module.findFirst({
                where: {
                    code: code,
                    semester: semester
                }
            })
            return module
        }
        catch (error) {
            throw error
        }
    }
}