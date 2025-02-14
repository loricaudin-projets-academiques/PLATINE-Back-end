/*
  Warnings:

  - The primary key for the `Job` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- DropForeignKey
ALTER TABLE "Job" DROP CONSTRAINT "Job_job_offer_id_fkey";

-- AlterTable
ALTER TABLE "Job" DROP CONSTRAINT "Job_pkey",
ALTER COLUMN "job_offer_id" DROP NOT NULL,
ADD CONSTRAINT "Job_pkey" PRIMARY KEY ("user_id", "company_id", "tutor_id");

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_job_offer_id_fkey" FOREIGN KEY ("job_offer_id") REFERENCES "Job_offer"("id_job_offer") ON DELETE SET NULL ON UPDATE CASCADE;
