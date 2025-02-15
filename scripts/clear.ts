import prisma from "@/libs/prisma";
import logger from "@/utils/logger";

async function clear() {
    try {
        logger.info("Starting clear process...");

        // 1. First clear all junction/relation tables
        logger.info("Clearing junction tables...");
        await prisma.mail_receiver_interaction.deleteMany();
        await prisma.mail_receiver.deleteMany();
        await prisma.lesson_group.deleteMany();
        await prisma.user_defense.deleteMany();
        await prisma.user_module.deleteMany();
        await prisma.module_skill.deleteMany();
        await prisma.user_access.deleteMany();
        await prisma.role_access.deleteMany();
        await prisma.user_role.deleteMany();

        // 2. Clear dependent entities that don't have dependents
        logger.info("Clearing dependent entities...");
        await prisma.grade.deleteMany();
        await prisma.justification.deleteMany();
        await prisma.late_arrival.deleteMany();
        await prisma.absence.deleteMany();
        await prisma.notification.deleteMany();
        await prisma.application.deleteMany();
        await prisma.candidate_info.deleteMany();
        await prisma.mentor_Disponibility.deleteMany();
        await prisma.tutor_Disponibility.deleteMany();
        await prisma.availability.deleteMany();
        await prisma.extension_request.deleteMany();
        await prisma.ticket_modification.deleteMany();

        // 3. Clear entities with simple foreign key relationships
        logger.info("Clearing entities with simple relationships...");
        await prisma.defense.deleteMany();
        await prisma.defense_Range.deleteMany();
        await prisma.mail.deleteMany();
        await prisma.event.deleteMany();
        await prisma.summary.deleteMany();
        await prisma.evaluation.deleteMany();
        await prisma.lesson.deleteMany();
        await prisma.room.deleteMany();

        // 4. Clear job-related entities in order
        logger.info("Clearing job-related entities...");
        await prisma.job.deleteMany();
        await prisma.job_offer.deleteMany();
        await prisma.tutor.deleteMany();

        logger.info("Deleting contacts...");
        await prisma.contact.deleteMany();
        await prisma.company.deleteMany();

        // 5. Clear curriculum and related entities
        logger.info("Clearing curriculum-related entities...");
        await prisma.module.deleteMany();
        await prisma.skill.deleteMany();
        await prisma.curriculum.deleteMany();

        // 6. Clear organizational entities
        logger.info("Clearing organizational entities...");
        // First remove group references from users
        await prisma.user.updateMany({
            data: { id_group: null }
        });
        await prisma.group.deleteMany();
        await prisma.semester.deleteMany();
        
        // 7. Clear core entities
        logger.info("Clearing core entities...");
        await prisma.role.deleteMany();
        await prisma.access.deleteMany();
        
        // 8. Finally clear users
        logger.info("Clearing users...");
        await prisma.user.deleteMany();

        logger.success("Database cleared successfully!");
    } catch (error) {
        logger.error("Error during clearing:", error);
        throw error;
    } finally {
        await prisma.$disconnect();
    }
}

// Run the clear function
clear()
    .catch((error) => {
        console.error("Failed to clear database:", error);
        process.exit(1);
    });