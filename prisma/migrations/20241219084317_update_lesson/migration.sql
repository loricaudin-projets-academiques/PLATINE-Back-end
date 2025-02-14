/*
  Warnings:

  - You are about to drop the column `type` on the `Module` table. All the data in the column will be lost.
  - Added the required column `type` to the `Lesson` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "LessonType" AS ENUM ('CM', 'TP', 'TD', 'PE', 'DS');

-- AlterTable
ALTER TABLE "Availability" ADD COLUMN     "priority" INTEGER;

-- AlterTable
ALTER TABLE "Company" ADD COLUMN     "blacklisted" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "Lesson" ADD COLUMN     "type" "LessonType" NOT NULL;

-- AlterTable
ALTER TABLE "Module" DROP COLUMN "type";

-- AddForeignKey
ALTER TABLE "Lesson" ADD CONSTRAINT "Lesson_module_id_fkey" FOREIGN KEY ("module_id") REFERENCES "Module"("id_module") ON DELETE RESTRICT ON UPDATE CASCADE;
