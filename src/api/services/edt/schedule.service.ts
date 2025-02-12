import prisma from "@/libs/prisma";
import axios from "axios";

export class ScheduleService {
    async Export(resources: any): Promise<unknown> {  // TODO : change return type because unknown makes me wanna jump off the window
        try{
            const response = await axios.get(`https://adelb.univ-lyon1.fr/jsp/custom/modules/plannings/anonymous_cal.jsp?resources=${resources}&projectId=0&calType=ical&firstDate=2024-08-19&lastDate=2025-08-01`);
            if(response.data) {
                return response.data;
            } else {
                return null;
            }
        }
        catch (error){
            console.log(error);
            
            return false;
        }
    }

    async GetByDate(resourceCodes: string, startDate: string, endDate: string): Promise<string> {  // TODO : change return type because unknown makes me wanna jump off the window
        try{
            const response = await axios.get(`https://adelb.univ-lyon1.fr/jsp/custom/modules/plannings/anonymous_cal.jsp?resources=${resourceCodes}&projectId=0&calType=ical&firstDate=${startDate}&lastDate=${endDate}`);
            if(response.data) {
                return response.data;
            } else {
                throw new Error();
            }
        }
        catch (error){
            console.log(error);
            
            throw new Error()
        }
    }
}