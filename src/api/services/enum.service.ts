import { status } from "@prisma/client";


export class EnumService {
    getStatus(): status[] {
        try {
            return Object.values(status);
        } catch (error) {
            //todo ajout log erreur
            return [];
        }
    }

    isValidstatus(stat: string): boolean{
        try {
            return Object.values(status).includes(stat as status);
        } catch (error) {
            // logger.error('Failed to validate room type', { error });
            //todo ajout log erreur
            return false;
        }
    }
}

export default new EnumService();