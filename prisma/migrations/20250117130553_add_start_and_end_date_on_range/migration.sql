/*
  Warnings:

  - Added the required column `end_date` to the `Defense_Range` table without a default value. This is not possible if the table is not empty.
  - Added the required column `start_date` to the `Defense_Range` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Defense_Range" ADD COLUMN     "end_date" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "start_date" TIMESTAMP(3) NOT NULL;
