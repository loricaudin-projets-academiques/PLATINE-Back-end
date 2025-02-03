/*
  Warnings:

  - The `status` column on the `Job_offer` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Made the column `job_offer_id` on table `Job` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "Job_Offer_Status" AS ENUM ('open', 'close');

-- DropForeignKey
ALTER TABLE "Job" DROP CONSTRAINT "Job_job_offer_id_fkey";

-- AlterTable
ALTER TABLE "Job" ALTER COLUMN "job_offer_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Job_offer" ALTER COLUMN "description" DROP NOT NULL,
ALTER COLUMN "address" DROP NOT NULL,
DROP COLUMN "status",
ADD COLUMN     "status" "Job_Offer_Status" NOT NULL DEFAULT 'open',
ALTER COLUMN "start_date" DROP NOT NULL,
ALTER COLUMN "end_date" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_job_offer_id_fkey" FOREIGN KEY ("job_offer_id") REFERENCES "Job_offer"("id_job_offer") ON DELETE RESTRICT ON UPDATE CASCADE;
