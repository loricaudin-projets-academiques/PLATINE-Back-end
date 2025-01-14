import prisma from '@/libs/prisma';
import profRessourcesService, { ProfRessourcesService } from './../../services/ress/profRessources.service';
import { Request, Response } from "express"
import { Module, Module_skill } from '@/types/profRessources';
import { Module as PrismaModule } from '@prisma/client';

export class ProfRessourcesController {
    constructor(private ProfRessourcesService: ProfRessourcesService) { }

    async getAll(req: Request, res: Response) {

        const modules = await prisma.module.findMany();

        if (modules.length === 0){
            res.json("Pas de modules").status(400)
            return;
        }

        let RealModules:Module[] = []

        for (let i = 0;i<modules.length;i++){
            let currentModule:Module  = {
                id : modules[i].id_module,
                apogee_code: modules[i].apogee_code,
                code: modules[i].code,
                module_skills : [],
                semester : modules[i].semester,
                title: modules[i].title,
                type : modules[i].type
            }
            const module_skills = await prisma.module_skill.findMany({
                where: {
                    module_id : currentModule.id,
                }
            })
            for (let j = 0;j<module_skills.length;j++){
                const skills = await prisma.skill.findMany({
                    where:{
                        id_skill: module_skills[j].skill_id
                    }
                })
                for (let v = 0;v<skills.length;v++){
                    let current_module_skill:Module_skill = {
                        id: module_skills[j].module_id,
                        coefficient: module_skills[j].coefficient,
                        skill: {
                            id: skills[v].id_skill,
                            description: skills[v].description,
                            title : skills[v].title
                        }
                    }
                    currentModule.module_skills.push(current_module_skill)
                }
            }
            RealModules.push(currentModule);
        }
        res.json(RealModules).status(200)
        return;
    }

    async getById(req: Request, res: Response) {
        const {id} = req.params

        const user_modules = await prisma.user_module.findMany({
            where: {
                user_id: id
            }
        })

        if (user_modules.length === 0){
            res.send("Pas de modules pour ce professeur").status(400)
            return;
        }

        let modules:PrismaModule[] = []

        for (let i =0;i<user_modules.length;i++ ){
            const currentModule = await prisma.module.findUnique({
                where:{
                    id_module: user_modules[i].module_id
                }
            })
            if (currentModule !== null){
            modules.push(currentModule)
            }
        }

        if (modules.length === 0){
            res.json("Pas de modules").status(400)
            return;
        }

        let RealModules:Module[] = []

        for (let i = 0;i<modules.length;i++){
            let currentModule:Module  = {
                id : modules[i].id_module,
                apogee_code: modules[i].apogee_code,
                code: modules[i].code,
                module_skills : [],
                semester : modules[i].semester,
                title: modules[i].title,
                type : modules[i].type
            }
            const module_skills = await prisma.module_skill.findMany({
                where: {
                    module_id : currentModule.id,
                }
            })
            for (let j = 0;j<module_skills.length;j++){
                const skills = await prisma.skill.findMany({
                    where:{
                        id_skill: module_skills[j].skill_id
                    }
                })
                for (let v = 0;v<skills.length;v++){
                    let current_module_skill:Module_skill = {
                        id: module_skills[j].module_id,
                        coefficient: module_skills[j].coefficient,
                        skill: {
                            id: skills[v].id_skill,
                            description: skills[v].description,
                            title : skills[v].title
                        }
                    }
                    currentModule.module_skills.push(current_module_skill)
                }
            }
            RealModules.push(currentModule);
        }
        res.json(RealModules).status(200)
        return;
    }
}
