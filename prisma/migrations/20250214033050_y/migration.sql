/*
  Warnings:

  - You are about to drop the column `semester_id` on the `Availability` table. All the data in the column will be lost.
  - Added the required column `semester` to the `Availability` table without a default value. This is not possible if the table is not empty.
  - Added the required column `year` to the `Availability` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Availability" DROP CONSTRAINT "Availability_semester_id_fkey";

-- AlterTable
ALTER TABLE "Availability" DROP COLUMN "semester_id",
ADD COLUMN     "semester" INTEGER NOT NULL,
ADD COLUMN     "year" INTEGER NOT NULL;
