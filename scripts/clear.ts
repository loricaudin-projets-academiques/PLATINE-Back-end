import prisma from "@/libs/prisma";
import logger from "@/utils/logger";

async function clear() {
    try {
        logger.info("Starting clear process...");

        // Delete summaries first as they reference semesters
        logger.info("Deleting summaries...");
        await prisma.summary.deleteMany();

        // Delete mentor and tutor disponibilities first as they reference defense ranges
        logger.info("Deleting mentor disponibilities...");
        await prisma.mentor_Disponibility.deleteMany();

        logger.info("Deleting tutor disponibilities...");
        await prisma.tutor_Disponibility.deleteMany();

        // Delete defense ranges before jobs
        logger.info("Deleting defense ranges...");
        await prisma.defense_Range.deleteMany();

        // Delete user defenses as they reference both users and defenses
        logger.info("Deleting user defenses...");
        await prisma.user_defense.deleteMany();

        // Delete defenses as they reference jobs
        logger.info("Deleting defenses...");
        await prisma.defense.deleteMany();

        // Delete applications as they reference users and job offers
        logger.info("Deleting applications...");
        await prisma.application.deleteMany();

        // Delete candidate info as they reference users
        logger.info("Deleting candidate info...");
        await prisma.candidate_info.deleteMany();

        // Delete jobs as they reference users, companies, job offers, and tutors
        logger.info("Deleting jobs...");
        await prisma.job.deleteMany();

        // Delete job offers as they reference companies
        logger.info("Deleting job offers...");
        await prisma.job_offer.deleteMany();

        // Delete tutors as they reference users
        logger.info("Deleting tutors...");
        await prisma.tutor.deleteMany();

        // Delete companies
        logger.info("Deleting companies...");
        await prisma.company.deleteMany();

        // Delete user modules
        logger.info("Deleting user modules...");
        await prisma.user_module.deleteMany();

        // Delete evaluations
        logger.info("Deleting evaluations...");
        await prisma.evaluation.deleteMany();

        // Delete modules
        logger.info("Deleting modules...");
        await prisma.module.deleteMany();

        // Delete curriculum
        logger.info("Deleting curriculum...");
        await prisma.curriculum.deleteMany();

        // Delete student availabilities
        logger.info("Deleting availabilities...");
        await prisma.availability.deleteMany();

        // Delete students from groups first (to avoid circular references)
        logger.info("Updating users to remove group references...");
        await prisma.user.updateMany({
            data: {
                id_group: null
            }
        });

        // Delete groups (which have references to created_by and updated_by)
        logger.info("Deleting groups...");
        await prisma.group.deleteMany();

        // Delete ticket modification
        logger.info("Deleting ticket modification...")
        await prisma.ticket_modification.deleteMany();

        // Delete lessons
        logger.info("Deleting lesson...")
        await prisma.lesson.deleteMany();

        // Delete classes
        // logger.info("Deleting classes...");
        // await prisma.class.deleteMany();

        // Delete semesters
        logger.info("Deleting semesters...");
        await prisma.semester.deleteMany();

        // Delete user accesses and roles
        logger.info("Deleting user accesses...");
        await prisma.user_access.deleteMany();

        logger.info("Deleting user roles...");
        await prisma.user_role.deleteMany();

        logger.info("Deleting role accesses...");
        await prisma.role_access.deleteMany();

        // Delete roles and accesses
        logger.info("Deleting roles...");
        await prisma.role.deleteMany();

        logger.info("Deleting accesses...");
        await prisma.access.deleteMany();

        // Delete user modules
        logger.info("Deleting user modules...");
        await prisma.user_module.deleteMany();


        // Delete extensions
        logger.info("Deleting extensions...");
        await prisma.extension_request.deleteMany();

        // Delete evaluations
        logger.info("Deleting evaluations...");
        await prisma.evaluation.deleteMany();

        // Delete modules
        logger.info("Deleting modules...");
        await prisma.module.deleteMany();

        // Delete curriculum
        logger.info("Deleting curriculum...");
        await prisma.curriculum.deleteMany();

        // Now we can safely delete users
        logger.info("Deleting users...");
        await prisma.user.deleteMany();

        logger.success("Clear completed successfully!");
    } catch (error) {
        logger.error("Error during clearing:", error);
        throw error;
    }
}

// Run the clear function
clear()
    .catch((error) => {
        console.error("Failed to clear database:", error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });