export interface StudentData {
    ID: string;
    Nom: string;
    Prénom: string;
    Mails_etu: string;

    Effectif_BUT1?: string;
    Effectif_BUT2?: string;
    Effectif_BUT3?: string;

    Nb_ABI_S5?: string;

    Apprentissage_BUT2?: string;
    Apprentissage_BUT3?: string;
    Parcours_BUT2?: string;
    Parcours_BUT3?: string;

    ProgrammationBUT1?: string;
    ProgrammationBUT2?: string;
    ProgrammationBUT3?: string;
    RangProgBUT1?: string;
    RangProgBUT2?: string;
    RangProgBUT3?: string;

    DonneesBUT1?: string;
    DonneesBUT2?: string;
    DonneesBUT3?: string;
    RangDonnBUT1?: string;
    RangDonnBUT2?: string;
    RangDonnBUT3?: string;

    ASRBUT1?: string;
    ASRBUT2?: string;
    ASRBUT3?: string;
    RangASRBUT1?: string;
    RangASRBUT2?: string;
    RangASRBUT3?: string;

    MathsBUT1? :string;
    MathsBUT2? :string;
    MathsBUT3? :string;
    RangMathsBUT1?: string;
    RangMathsBUT2?: string;
    RangMathsBUT3?: string;

    AnglaisBUT1?: string;
    AnglaisBUT2?: string;
    AnglaisBUT3?: string;
    RangAnglaisBUT1?: string;
    RangAnglaisBUT2?: string;
    RangAnglaisBUT3?: string;

    EGOBUT1?: string;
    EGOBUT2?: string;
    EGOBUT3?: string;
    RangEGOBUT1?: string;
    RangEGOBUT2?: string;
    RangEGOBUT3?: string;

    CommunicationBUT1?: string;
    CommunicationBUT2?: string;
    CommunicationBUT3?: string;
    RangCommBUT1?: string;
    RangCommBUT2?: string;
    RangCommBUT3?: string;
}

export enum lessonDescription {
    progBUT1 = 'Introduction à l\'algorithmique et au\n' +
        'développement en C, Développement\n' +
        'd\'interfaces Web, Programmation orientée\n' +
        'objet (Java), Développement d\'IHM (Java)',
    progBUT2 = 'Développement Web (Php, Javascript)\n' +
        'Algorithmique avancée, Architecture\n' +
        'logicielle (framework Symfony)',
    progBUT3 = 'Programmation avancée (Angular, SpringBoot),\n' +
        'Programmation multimédia, Qualité algorithmique, Qualité de\n' +
        'développement',

    donneesBUT1 = 'Introduction BD : SQL, Exploitation BD',
    donneesBUT2 = 'SQL et programmation, MongoDB',
    donneesBUT3 = 'Nouvelles BD (MongoDB avancé, Neo4j)',

    ASRBUT1 = 'Introduction aux systèmes d’exploitation\n' +
        'Fonctionnement bas niveau\n' +
        'Communication services et réseaux',
    ASRBUT2 = 'Programmation système et réseau,\n' +
        'Virtualisation, Réseau',
    ASRBUT3 = 'Automatisation, Virtualisation avancée',

    mathsBUT1 = 'Maths discrètes, Outils mathématiques\n' +
        'fondamentaux, Graphes, Statistiques\n' +
        'descriptives, Méthodes numériques',
    mathsBUT2 = 'Probabilités, Cryptographie\n' +
        'Méthodes d’optimisation, Automates',
    mathsBUT3 = 'Modélisations mathématiques, Aide à la décision',

    EGOBUT1 = 'Économie durable et numérique, Gestion\n' +
        'des organisations, Gestion de projets\n' +
        'informatiques',
    EGOBUT2 = 'Management des SI, Droit des\n' +
        'contrats et du numérique,\n' +
        'Management avancé des SI',
    EGOBUT3 = 'Management d’une équipe informatique, Ecoconception des\n' +
        'services numériques',

    commBUT1 = 'Bases de la communication,\n' +
        'Communication technique, PPP',
    commBUT2 = 'Communication professionnelle,\n' +
        'Communication interne, PPP',
    commBUT3 = 'Communication, PPP ',

    abs = 'Nombre d’absences injustifiées ',
};

export enum lessonsName {
    PROGRAMMATION = 'Programmation',
    DONNEES = 'Donnees',
    ASR = 'Admin-Système-Réseaux',
    MATHS = 'Maths',
    ANGLAIS = 'Anglais',
    EGO = 'Economie - gestion de projets',
    COMMUNICATION = 'Communication',
}









