import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import { Prisma, Application } from "@prisma/client"
import { ProfessorRessources } from "@/types/profRessources"

export class ProfRessourcesService {
    async getAll(id: string): Promise<ProfessorRessources | null> {
        if (!checkStringNotEmpty(id)) return null
        return {
            id:"oe",
            groups:[],
            modules: [],
            univ_email: "oe",
            identifier: "p2200699"
        }
    }

}

export default new ProfRessourcesService()