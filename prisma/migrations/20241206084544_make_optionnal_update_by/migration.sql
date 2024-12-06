-- DropForeignKey
ALTER TABLE "Absence" DROP CONSTRAINT "Absence_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Access" DROP CONSTRAINT "Access_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Application" DROP CONSTRAINT "Application_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Candidate_info" DROP CONSTRAINT "Candidate_info_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Class" DROP CONSTRAINT "Class_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Company" DROP CONSTRAINT "Company_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Curriculum" DROP CONSTRAINT "Curriculum_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Defense" DROP CONSTRAINT "Defense_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Evaluation" DROP CONSTRAINT "Evaluation_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Event" DROP CONSTRAINT "Event_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Extension_request" DROP CONSTRAINT "Extension_request_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Grade" DROP CONSTRAINT "Grade_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Group" DROP CONSTRAINT "Group_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Job" DROP CONSTRAINT "Job_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Job_offer" DROP CONSTRAINT "Job_offer_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Justification" DROP CONSTRAINT "Justification_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Late_arrival" DROP CONSTRAINT "Late_arrival_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Lesson" DROP CONSTRAINT "Lesson_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Mail" DROP CONSTRAINT "Mail_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Mail_receiver" DROP CONSTRAINT "Mail_receiver_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Mail_receiver_interaction" DROP CONSTRAINT "Mail_receiver_interaction_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Module" DROP CONSTRAINT "Module_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Notification" DROP CONSTRAINT "Notification_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Request" DROP CONSTRAINT "Request_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Role" DROP CONSTRAINT "Role_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Semester" DROP CONSTRAINT "Semester_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Skill" DROP CONSTRAINT "Skill_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Summary" DROP CONSTRAINT "Summary_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Ticket_modification" DROP CONSTRAINT "Ticket_modification_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Tutor" DROP CONSTRAINT "Tutor_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "User" DROP CONSTRAINT "User_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "User_defense" DROP CONSTRAINT "User_defense_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "User_module" DROP CONSTRAINT "User_module_updated_by_user_id_fkey";

-- AlterTable
ALTER TABLE "Absence" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Access" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Application" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Candidate_info" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Class" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Company" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Curriculum" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Defense" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Evaluation" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Event" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Extension_request" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Grade" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Group" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Job" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Job_offer" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Justification" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Late_arrival" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Lesson" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Mail" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Mail_receiver" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Mail_receiver_interaction" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Module" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Module_skill" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Notification" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Request" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Role" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Role_access" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Semester" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Skill" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Summary" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Ticket_modification" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Tutor" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "User" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "User_access" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "User_defense" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "User_module" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "User_role" ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Role" ADD CONSTRAINT "Role_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Access" ADD CONSTRAINT "Access_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Group" ADD CONSTRAINT "Group_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Class" ADD CONSTRAINT "Class_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Semester" ADD CONSTRAINT "Semester_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Lesson" ADD CONSTRAINT "Lesson_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Request" ADD CONSTRAINT "Request_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Ticket_modification" ADD CONSTRAINT "Ticket_modification_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Curriculum" ADD CONSTRAINT "Curriculum_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Module" ADD CONSTRAINT "Module_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Skill" ADD CONSTRAINT "Skill_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Evaluation" ADD CONSTRAINT "Evaluation_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Grade" ADD CONSTRAINT "Grade_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Extension_request" ADD CONSTRAINT "Extension_request_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Late_arrival" ADD CONSTRAINT "Late_arrival_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Absence" ADD CONSTRAINT "Absence_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Justification" ADD CONSTRAINT "Justification_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mail" ADD CONSTRAINT "Mail_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mail_receiver" ADD CONSTRAINT "Mail_receiver_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Event" ADD CONSTRAINT "Event_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mail_receiver_interaction" ADD CONSTRAINT "Mail_receiver_interaction_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Summary" ADD CONSTRAINT "Summary_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Notification" ADD CONSTRAINT "Notification_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Company" ADD CONSTRAINT "Company_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Tutor" ADD CONSTRAINT "Tutor_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Application" ADD CONSTRAINT "Application_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Candidate_info" ADD CONSTRAINT "Candidate_info_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Job_offer" ADD CONSTRAINT "Job_offer_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Defense" ADD CONSTRAINT "Defense_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "User_defense" ADD CONSTRAINT "User_defense_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "User_module" ADD CONSTRAINT "User_module_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;
