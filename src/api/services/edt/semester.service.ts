import prisma from "@/libs/prisma";
import { error } from "console";

export class SemesterService {
    async GetByParam(year: number, semester_number: string) {
        console.log(year)
        try {
            const semester = await prisma.semester.findFirst({
                where: {
                    semester_number: semester_number,
                    academic_year: year
                }
            })
            return semester
        }
        catch (error) {
            throw error;
        }

    }
}