import prisma from "@/libs/prisma";
import { Prisma, status } from "@prisma/client";
import axios from "axios";

export class ScheduleExportService {
    async Create(create): Promise<unknown> {  // TODO : change return type because unknown makes me wanna jump off the window
        try{
            const response = await axios.get(`https://adelb.univ-lyon1.fr/jsp/custom/modules/plannings/anonymous_cal.jsp?resources=${create}&projectId=0&calType=ical&firstDate=2024-08-19&lastDate=2025-08-01`);
            console.log("ici ==>", response.data)
            if(response.data) {
                console.log(response.data)
                return response.data;
            } else {
                return null;
            }
        }
        catch (error){
            console.log("AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA")
            console.log(error);
            return false;
        }
    }
}