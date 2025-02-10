/*
  Warnings:

  - You are about to drop the column `resource_id` on the `Absence` table. All the data in the column will be lost.
  - You are about to drop the column `summary_id` on the `Absence` table. All the data in the column will be lost.
  - You are about to drop the column `semester_id` on the `Group` table. All the data in the column will be lost.
  - You are about to drop the column `file_name` on the `Justification` table. All the data in the column will be lost.
  - You are about to drop the column `room_id` on the `Lesson` table. All the data in the column will be lost.
  - You are about to drop the column `resourceCode` on the `User` table. All the data in the column will be lost.
  - You are about to drop the `Contact` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Lesson_group` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Room` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `email` to the `Company` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone` to the `Company` table without a default value. This is not possible if the table is not empty.
  - Made the column `created_by_user_id` on table `Defense_Range` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `class_id` to the `Group` table without a default value. This is not possible if the table is not empty.
  - Added the required column `file` to the `Justification` table without a default value. This is not possible if the table is not empty.
  - Added the required column `class_id` to the `Lesson` table without a default value. This is not possible if the table is not empty.
  - Added the required column `room` to the `Lesson` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Contact" DROP CONSTRAINT "Contact_company_id_fkey";

-- DropForeignKey
ALTER TABLE "Defense_Range" DROP CONSTRAINT "Defense_Range_created_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Group" DROP CONSTRAINT "Group_semester_id_fkey";

-- DropForeignKey
ALTER TABLE "Lesson" DROP CONSTRAINT "Lesson_room_id_fkey";

-- DropForeignKey
ALTER TABLE "Lesson_group" DROP CONSTRAINT "Lesson_group_group_id_fkey";

-- DropForeignKey
ALTER TABLE "Lesson_group" DROP CONSTRAINT "Lesson_group_lesson_id_fkey";

-- DropForeignKey
ALTER TABLE "Room" DROP CONSTRAINT "Room_created_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Room" DROP CONSTRAINT "Room_updated_by_user_id_fkey";

-- AlterTable
ALTER TABLE "Absence" DROP COLUMN "resource_id",
DROP COLUMN "summary_id";

-- AlterTable
ALTER TABLE "Company" ADD COLUMN     "email" TEXT NOT NULL,
ADD COLUMN     "phone" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Defense_Range" ALTER COLUMN "created_by_user_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Group" DROP COLUMN "semester_id",
ADD COLUMN     "class_id" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Justification" DROP COLUMN "file_name",
ADD COLUMN     "file" BYTEA NOT NULL;

-- AlterTable
ALTER TABLE "Lesson" DROP COLUMN "room_id",
ADD COLUMN     "class_id" TEXT NOT NULL,
ADD COLUMN     "room" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "User" DROP COLUMN "resourceCode",
ADD COLUMN     "refresh_token" TEXT,
ADD COLUMN     "ressourceCode" INTEGER;

-- DropTable
DROP TABLE "Contact";

-- DropTable
DROP TABLE "Lesson_group";

-- DropTable
DROP TABLE "Room";

-- DropEnum
DROP TYPE "RoomType";

-- DropEnum
DROP TYPE "StatusCompany";

-- CreateTable
CREATE TABLE "Class" (
    "id_class" TEXT NOT NULL,
    "class_name" TEXT NOT NULL,
    "semester_id" TEXT NOT NULL,
    "created_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by_user_id" TEXT NOT NULL,
    "updated_by_user_id" TEXT,

    CONSTRAINT "Class_pkey" PRIMARY KEY ("id_class")
);

-- AddForeignKey
ALTER TABLE "Group" ADD CONSTRAINT "Group_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES "Class"("id_class") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Class" ADD CONSTRAINT "Class_created_by_user_id_fkey" FOREIGN KEY ("created_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Class" ADD CONSTRAINT "Class_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Class" ADD CONSTRAINT "Class_semester_id_fkey" FOREIGN KEY ("semester_id") REFERENCES "Semester"("id_semester") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Lesson" ADD CONSTRAINT "Lesson_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES "Class"("id_class") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Defense_Range" ADD CONSTRAINT "Defense_Range_created_by_user_id_fkey" FOREIGN KEY ("created_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;
