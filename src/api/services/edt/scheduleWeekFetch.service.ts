import prisma from "@/libs/prisma";
import axios from "axios";

export class ScheduleWeekFetchService {
    async Create(resourceCodes: string, startDate: string, endDate: string): Promise<unknown> {  // TODO : change return type because unknown makes me wanna jump off the window
        try{
            const response = await axios.get(`https://adelb.univ-lyon1.fr/jsp/custom/modules/plannings/anonymous_cal.jsp?resources=${resourceCodes}&projectId=0&calType=ical&firstDate=${startDate}&lastDate=${endDate}`);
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
}