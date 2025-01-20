import { Availability_status, DayWeek, LessonType, status } from "@prisma/client";


export class EnumService {
    //#region Status
    getStatus(): status[] {
        try {
            return Object.values(status);
        } catch (error) {
            //todo ajout log erreur
            return [];
        }
    }

    isValidstatus(stat: string): boolean {
        try {
            return Object.values(status).includes(stat as status);
        } catch (error) {
            // logger.error('Failed to validate room type', { error });
            //todo ajout log erreur
            return false;
        }
    }
    IsValidated(stat: string): boolean {
        try {
            if (this.isValidstatus(stat)) {
                if (stat === status.validated) {
                    return true;
                }
                else {
                    return false;
                }
            }
            else {
                return false;
            }
        }
        catch {
            return false;
        }
    }
    IsRefused(stat: string): boolean {
        try {
            if (this.isValidstatus(stat)) {
                if (stat === status.refused) {
                    return true;
                }
                else {
                    return false;
                }
            }
            else {
                return false;
            }
        }
        catch {
            return false;
        }
    }
    IsPending(stat: string): boolean {
        try {
            if (this.isValidstatus(stat)) {
                if (stat === status.pending) {
                    return true;
                }
                else {
                    return false;
                }
            }
            else {
                return false;
            }
        }
        catch {
            return false;
        }
    }
    //#endregion

    //#region Availability
    getAvailabilityStatus(): Availability_status[] {
        try {
            return Object.values(Availability_status)
        }
        catch (error) {
            return []
        }
    }
    isValidAvailabilityStatus(stat: string): boolean {
        try {
            return this.getAvailabilityStatus().includes(stat as Availability_status);
        } catch (error) {
            // logger.error('Failed to validate room type', { error });
            //todo ajout log erreur
            return false;
        }
    }

    //#endregion 

    //#region DayWeek

    getDayWeek(): DayWeek[] {
        try {
            return Object.values(DayWeek)
        }
        catch {
            return []
        }
    }
    isValidDayWeek(day: string): boolean {
        try {
            return this.getDayWeek().includes(day as DayWeek);
        }
        catch {
            return false
        }
    }

    //#endregion
    //#region LessonType
    getLessonType(): LessonType[] {
        try {
            return Object.values(LessonType);
        } catch (error) {
            return [];
        }
    }
    isValidLessonType(type: string): boolean {
        try {
            return Object.values(LessonType).includes(type as LessonType);
        } catch (error) {
            return false;
        }
    }
    //#endregion
}

export default new EnumService();