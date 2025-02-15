/*
  Warnings:

  - The values [alternation] on the enum `Offer_type` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "Offer_type_new" AS ENUM ('internship', 'apprenticeship');
ALTER TABLE "Job_offer" ALTER COLUMN "type" TYPE "Offer_type_new" USING ("type"::text::"Offer_type_new");
ALTER TYPE "Offer_type" RENAME TO "Offer_type_old";
ALTER TYPE "Offer_type_new" RENAME TO "Offer_type";
DROP TYPE "Offer_type_old";
COMMIT;

-- AlterTable
ALTER TABLE "Availability" ALTER COLUMN "start_hour" SET DATA TYPE TEXT,
ALTER COLUMN "end_hour" SET DATA TYPE TEXT;
