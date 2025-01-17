interface TimeSlot {
    startTime: Date;
    endTime: Date;
}

interface Availability {
    userId?: string;
    name?: string;
    timeSlots: TimeSlot[];
}

class DefenseScheduler {
    private static DEFENSE_DURATION = 60; // durée en minutes

    /**
     * Trouve les créneaux communs entre plusieurs disponibilités
     */
    private static findCommonTimeSlots(availabilities: Availability[]): TimeSlot[] {
        if (availabilities.length === 0) return [];
        
        // On part des créneaux du premier participant
        let commonSlots = [...availabilities[0].timeSlots];
        
        // Pour chaque autre participant
        for (let i = 1; i < availabilities.length; i++) {
            const currentSlots = availabilities[i].timeSlots;
            commonSlots = this.intersectTimeSlots(commonSlots, currentSlots);
        }
        
        return commonSlots;
    }

    /**
     * Trouve l'intersection entre deux ensembles de créneaux
     */
    private static intersectTimeSlots(slots1: TimeSlot[], slots2: TimeSlot[]): TimeSlot[] {
        const result: TimeSlot[] = [];
        let i = 0, j = 0;

        while (i < slots1.length && j < slots2.length) {
            const start = new Date(Math.max(slots1[i].startTime.getTime(), slots2[j].startTime.getTime()));
            const end = new Date(Math.min(slots1[i].endTime.getTime(), slots2[j].endTime.getTime()));

            if (start < end && this.getDurationInMinutes(start, end) >= this.DEFENSE_DURATION) {
                result.push({ startTime: start, endTime: end });
            }

            if (slots1[i].endTime < slots2[j].endTime) {
                i++;
            } else {
                j++;
            }
        }

        return result;
    }

    /**
     * Convertit les disponibilités de la BD en format TimeSlot
     */
    private static convertDBDisponibilitiesToTimeSlots(disponibilities: any[]): TimeSlot[] {
        return disponibilities.map(dispo => ({
            startTime: new Date(dispo.date),
            endTime: new Date(new Date(dispo.date).getTime() + this.DEFENSE_DURATION * 60000)
        }));
    }

    /**
     * Calcule la durée en minutes entre deux dates
     */
    private static getDurationInMinutes(start: Date, end: Date): number {
        return (end.getTime() - start.getTime()) / 60000;
    }

    /**
     * Trouve le meilleur créneau pour une soutenance
     */
    static findDefenseSlot(
        defenseRange: any, 
        tutorDisponibilities: any[], 
        mentorDisponibilities: any[],
        candidDisponibilities: any[] = []
    ): Date | null {
        // Conversion des disponibilités
        const availabilities: Availability[] = [
            {
                name: 'tutor',
                timeSlots: this.convertDBDisponibilitiesToTimeSlots(tutorDisponibilities)
            },
            {
                name: 'mentor',
                timeSlots: this.convertDBDisponibilitiesToTimeSlots(mentorDisponibilities)
            }
        ];

        // Ajout des disponibilités du candidat si fournies
        if (candidDisponibilities.length > 0) {
            availabilities.push({
                name: 'candidate',
                timeSlots: this.convertDBDisponibilitiesToTimeSlots(candidDisponibilities)
            });
        }

        // Recherche des créneaux communs
        const commonSlots = this.findCommonTimeSlots(availabilities);

        // Si aucun créneau commun n'est trouvé
        if (commonSlots.length === 0) {
            return null;
        }

        // Pour l'instant, on retourne le premier créneau disponible
        // On pourrait ajouter ici une logique pour choisir le "meilleur" créneau
        return commonSlots[0].startTime;
    }
}

export { DefenseScheduler, TimeSlot, Availability };