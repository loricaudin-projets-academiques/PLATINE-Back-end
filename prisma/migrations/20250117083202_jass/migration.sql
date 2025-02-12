/*
  Warnings:

  - You are about to drop the column `cover_letter_key_id` on the `Application` table. All the data in the column will be lost.
  - You are about to drop the column `cover_letter_key_version` on the `Application` table. All the data in the column will be lost.
  - You are about to drop the column `blacklisted` on the `Company` table. All the data in the column will be lost.
  - You are about to drop the column `type` on the `Lesson` table. All the data in the column will be lost.
  - You are about to drop the `Availability` table. If the table is not empty, all the data it contains will be lost.
  - Made the column `updated_by_user_id` on table `Absence` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Access` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Application` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Candidate_info` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Class` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Company` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Curriculum` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Defense` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Evaluation` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Event` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Extension_request` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Grade` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Group` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Job` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Job_offer` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Justification` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Late_arrival` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Lesson` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Mail` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Mail_receiver` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Mail_receiver_interaction` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `type` to the `Module` table without a default value. This is not possible if the table is not empty.
  - Made the column `updated_by_user_id` on table `Module` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Module_skill` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Notification` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Request` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Role` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Role_access` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Semester` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Skill` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Summary` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Ticket_modification` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `Tutor` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `User_access` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `User_defense` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `User_module` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_by_user_id` on table `User_role` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "Absence" DROP CONSTRAINT "Absence_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Access" DROP CONSTRAINT "Access_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Application" DROP CONSTRAINT "Application_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Availability" DROP CONSTRAINT "Availability_created_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Availability" DROP CONSTRAINT "Availability_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Availability" DROP CONSTRAINT "Availability_user_id_fkey";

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
ALTER TABLE "Lesson" DROP CONSTRAINT "Lesson_module_id_fkey";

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
ALTER TABLE "User_defense" DROP CONSTRAINT "User_defense_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "User_module" DROP CONSTRAINT "User_module_updated_by_user_id_fkey";

-- DropIndex
DROP INDEX "User_identifier_key";

-- DropIndex
DROP INDEX "User_univ_email_key";

-- AlterTable
ALTER TABLE "Absence" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Access" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Application" DROP COLUMN "cover_letter_key_id",
DROP COLUMN "cover_letter_key_version",
ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Candidate_info" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Class" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Company" DROP COLUMN "blacklisted",
ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Curriculum" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Defense" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Evaluation" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Event" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Extension_request" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Grade" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Group" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Job" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Job_offer" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Justification" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Late_arrival" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Lesson" DROP COLUMN "type",
ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Mail" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Mail_receiver" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Mail_receiver_interaction" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Module" ADD COLUMN     "type" TEXT NOT NULL,
ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Module_skill" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Notification" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Request" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Role" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Role_access" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Semester" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Skill" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Summary" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Ticket_modification" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Tutor" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "created_by_user_id" TEXT,
ALTER COLUMN "identifier" DROP NOT NULL;

-- AlterTable
ALTER TABLE "User_access" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "User_defense" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "User_module" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "User_role" ALTER COLUMN "updated_by_user_id" SET NOT NULL;

-- DropTable
DROP TABLE "Availability";

-- DropEnum
DROP TYPE "Availability_status";

-- DropEnum
DROP TYPE "DayWeek";

-- DropEnum
DROP TYPE "LessonType";

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_created_by_user_id_fkey" FOREIGN KEY ("created_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Role" ADD CONSTRAINT "Role_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Access" ADD CONSTRAINT "Access_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Group" ADD CONSTRAINT "Group_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Class" ADD CONSTRAINT "Class_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Semester" ADD CONSTRAINT "Semester_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Lesson" ADD CONSTRAINT "Lesson_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Request" ADD CONSTRAINT "Request_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Ticket_modification" ADD CONSTRAINT "Ticket_modification_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Curriculum" ADD CONSTRAINT "Curriculum_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Module" ADD CONSTRAINT "Module_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Skill" ADD CONSTRAINT "Skill_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Evaluation" ADD CONSTRAINT "Evaluation_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Grade" ADD CONSTRAINT "Grade_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Extension_request" ADD CONSTRAINT "Extension_request_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Late_arrival" ADD CONSTRAINT "Late_arrival_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Absence" ADD CONSTRAINT "Absence_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Justification" ADD CONSTRAINT "Justification_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mail" ADD CONSTRAINT "Mail_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mail_receiver" ADD CONSTRAINT "Mail_receiver_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Event" ADD CONSTRAINT "Event_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mail_receiver_interaction" ADD CONSTRAINT "Mail_receiver_interaction_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Summary" ADD CONSTRAINT "Summary_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Notification" ADD CONSTRAINT "Notification_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Company" ADD CONSTRAINT "Company_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Tutor" ADD CONSTRAINT "Tutor_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Application" ADD CONSTRAINT "Application_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Candidate_info" ADD CONSTRAINT "Candidate_info_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Job_offer" ADD CONSTRAINT "Job_offer_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Defense" ADD CONSTRAINT "Defense_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "User_defense" ADD CONSTRAINT "User_defense_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "User_module" ADD CONSTRAINT "User_module_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;
