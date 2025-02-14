import prisma from "@/libs/prisma"
import { checkStringNotEmpty } from "@/utils/check"
import { Prisma, Application, Curriculum } from "@prisma/client"
import { ProfessorRessources } from "@/types/profRessources"
import { error } from "console"

export class ProfRessourcesService {

    async create(create: Prisma.ModuleUncheckedCreateInput) {
        try {
            console.log("profressource", create);
            const newModule = await prisma.module.create({
                data: create
            });
            if (newModule) {
                return newModule;
            } else {
                console.log("erreur de création");
                throw new Error("Erreur lors de la création du module");
            }
        } catch (error) {
            console.log(error);
            throw error;
        }
    }
    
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

    async getCurriculum(curriculum_title: string): Promise<Curriculum | null> {
        if (!checkStringNotEmpty(curriculum_title)) return null;
    
        let curriculum;
    
        switch(curriculum_title) {
            case "BUT1":
                curriculum = await prisma.curriculum.findFirst({
                    where: {
                        title: "BUT 1",  // Cherche par title
                    },
                });
                break;
            case "BUT2":
                curriculum = await prisma.curriculum.findFirst({
                    where: {
                        title: "BUT 2",
                    },
                });
                break;
            case "BUT2DACS":
                curriculum = await prisma.curriculum.findFirst({
                    where: {
                        title: "BUT 2 DACS",
                    },
                });
                break;
            case "BUT3RA":
                curriculum = await prisma.curriculum.findFirst({
                    where: {
                        title: "Réalisation d'application",
                    },
                });
                break;
            case "BUT3AGED":
                curriculum = await prisma.curriculum.findFirst({
                    where: {
                        title: "BUT 3 AGED",
                    },
                });
                break;
            case "BUT3DACS":
                curriculum = await prisma.curriculum.findFirst({
                    where: {
                        title: "BUT 3 DACS",
                    },
                });
                break;
            case "BUTAS":
                curriculum = await prisma.curriculum.findFirst({
                    where: {
                        title: "Année spéciale",
                    },
                });
                break;
            case "licence":
                curriculum = await prisma.curriculum.findFirst({
                    where: {
                        title: "Licence professionnelle",
                    },
                });
                break;
            default:
                return null;
        }
    
        return curriculum;
    } 
}

export default new ProfRessourcesService()