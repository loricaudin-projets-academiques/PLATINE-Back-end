/*
  Warnings:

  - Added the required column `semester_id` to the `Availability` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Availability" ADD COLUMN     "semester_id" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Availability" ADD CONSTRAINT "Availability_semester_id_fkey" FOREIGN KEY ("semester_id") REFERENCES "Semester"("id_semester") ON DELETE RESTRICT ON UPDATE CASCADE;
