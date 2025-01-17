/*
  Warnings:

  - Added the required column `name` to the `Evaluation` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Evaluation" ADD COLUMN     "name" TEXT NOT NULL;
