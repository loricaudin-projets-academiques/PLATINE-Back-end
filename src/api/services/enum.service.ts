import { Availability_status, status } from "@prisma/client";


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
    IsValidated(stat: string ): boolean{
        try{
            if(this.isValidstatus(stat)){
                if(stat === status.validated){
                    return true;
                }
                else{
                    return false;
                }
            }
            else{
                return false;
            }
        }
        catch{
            return false;
        }
    }
    IsRefused(stat: string ): boolean{
        try{
            if(this.isValidstatus(stat)){
                if(stat === status.refused){
                    return true;
                }
                else{
                    return false;
                }
            }
            else{
                return false;
            }
        }
        catch{
            return false;
        }
    }
    IsPending(stat: string ): boolean{
        try{
            if(this.isValidstatus(stat)){
                if(stat === status.pending){
                    return true;
                }
                else{
                    return false;
                }
            }
            else{
                return false;
            }
        }
        catch{
            return false;
        }
    }

    getAvailibilityStatus(): Availability_status[]{
        try{
            return Object.values(Availability_status)
        }
        catch(error){
            return []
        }
    }

    isValidAvailibilitystatus(stat: string): boolean{
        try {
            return this.getAvailibilityStatus().includes(stat as Availability_status);
        } catch (error) {
            // logger.error('Failed to validate room type', { error });
            //todo ajout log erreur
            return false;
        }
    }
    
}

export default new EnumService();