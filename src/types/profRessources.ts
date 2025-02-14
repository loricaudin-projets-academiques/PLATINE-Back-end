export type Group = {
    id: string,
    name: string,
}

export type Class = {
    id: string,
    class_name: string,
    semester_id: string,
    groups: Group[]
}

export type ProfessorRessources = {
    id: string,
    identifier: string,
    univ_email: string,

    modules: Module[],
    groups: Group[]
}

export type Module = {
    id: string,
    title: string,
    code: string,
    //type: string,
    semester: number,
    apogee_code: string,
    module_skills: Module_skill[]
}

export type Skill = {
    id: string,
    title: string, 
    description: string
}

export type Module_skill = {
    id: string,
    skill: Skill,
    coefficient: number,
}