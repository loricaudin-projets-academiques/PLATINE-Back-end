import prisma from '@/libs/prisma';
import { ProfRessourcesService } from './../../services/ress/profRessources.service';
import { Request, Response, RequestHandler  } from "express"
import { Module, Module_skill } from '@/types/profRessources';
import { Prisma, Module as PrismaModule } from '@prisma/client';

export class ProfRessourcesController {
    constructor(private ProfRessourcesService: ProfRessourcesService) { }

    createRessource: RequestHandler = async (req: Request, res: Response) => {
        try {
            const newModule = req.body;
    
            // Vérification des champs obligatoires
            if (!newModule.title || !newModule.code || !newModule.semester || !newModule.apogee_code || !newModule.created_by_user_id || !newModule.curriculum_id) {
                res.status(400).json({ message: "Tous les champs obligatoires doivent être remplis." });
                return;
            }
    
            const curriculum = await this.ProfRessourcesService.getCurriculum(newModule.curriculum_id);
            // Préparer l'objet de module, sans le curriculum_id si absent
            const moduleParam: Prisma.ModuleUncheckedCreateInput = {
                title: newModule.title,
                code: newModule.code,
                semester: newModule.semester,
                td_hours: newModule.td_hours || 0,
                tp_hours: newModule.tp_hours || 0,
                cm_hours: newModule.cm_hours || 0,
                pe_hours: newModule.pe_hours || 0,
                apogee_code: newModule.apogee_code,
                curriculum_id: curriculum.id_curriculum || null,
                created_by_user_id: newModule.created_by_user_id,
            };
    
            // Créer le module en utilisant la méthode de service
            const module = await this.ProfRessourcesService.create(moduleParam);
    
            if (!module) {
                res.status(400).json({ message: "Erreur lors de la création du module." });
                return;
            }
    
            // Répondre avec succès
            res.status(200).json({ message: `Module créé : ${module.title}` });
        } catch (error) {
            console.error('Erreur lors de la création du module:', error);
            res.status(500).json({ message: "Erreur lors de la création du module.", error: (error as Error).message });
        }
    };
       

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
                //type : modules[i].type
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
                //type : modules[i].type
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
