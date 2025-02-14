/*
  Warnings:

  - You are about to drop the column `file_name` on the `Justification` table. All the data in the column will be lost.
  - Added the required column `file` to the `Justification` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Justification" DROP COLUMN "file_name",
ADD COLUMN     "file" BYTEA NOT NULL;
