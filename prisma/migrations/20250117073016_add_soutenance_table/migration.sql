/*
  Warnings:

  - The primary key for the `Job` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- DropForeignKey
ALTER TABLE "Job" DROP CONSTRAINT "Job_tutor_id_fkey";

-- AlterTable
ALTER TABLE "Job" DROP CONSTRAINT "Job_pkey",
ALTER COLUMN "tutor_id" DROP NOT NULL,
ADD CONSTRAINT "Job_pkey" PRIMARY KEY ("user_id", "company_id");

-- CreateTable
CREATE TABLE "Defense_Range" (
    "defense_range_id" TEXT NOT NULL,
    "job_id" TEXT NOT NULL,
    "created_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by_user_id" TEXT NOT NULL,
    "updated_by_user_id" TEXT,

    CONSTRAINT "Defense_Range_pkey" PRIMARY KEY ("defense_range_id")
);

-- CreateTable
CREATE TABLE "Tutor_Disponibility" (
    "tutor_disponibility_id" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "defense_range_id" TEXT NOT NULL,
    "creator_id" TEXT NOT NULL,

    CONSTRAINT "Tutor_Disponibility_pkey" PRIMARY KEY ("tutor_disponibility_id")
);

-- CreateTable
CREATE TABLE "Mentor_Disponibility" (
    "mentor_disponibility_id" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "defense_range_id" TEXT NOT NULL,
    "creator_id" TEXT NOT NULL,

    CONSTRAINT "Mentor_Disponibility_pkey" PRIMARY KEY ("mentor_disponibility_id")
);

-- AddForeignKey
ALTER TABLE "Defense_Range" ADD CONSTRAINT "Defense_Range_job_id_fkey" FOREIGN KEY ("job_id") REFERENCES "Job"("id_job") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Defense_Range" ADD CONSTRAINT "Defense_Range_created_by_user_id_fkey" FOREIGN KEY ("created_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Defense_Range" ADD CONSTRAINT "Defense_Range_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Tutor_Disponibility" ADD CONSTRAINT "Tutor_Disponibility_creator_id_fkey" FOREIGN KEY ("creator_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Tutor_Disponibility" ADD CONSTRAINT "Tutor_Disponibility_defense_range_id_fkey" FOREIGN KEY ("defense_range_id") REFERENCES "Defense_Range"("defense_range_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mentor_Disponibility" ADD CONSTRAINT "Mentor_Disponibility_creator_id_fkey" FOREIGN KEY ("creator_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mentor_Disponibility" ADD CONSTRAINT "Mentor_Disponibility_defense_range_id_fkey" FOREIGN KEY ("defense_range_id") REFERENCES "Defense_Range"("defense_range_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_tutor_id_fkey" FOREIGN KEY ("tutor_id") REFERENCES "Tutor"("id_tutor") ON DELETE SET NULL ON UPDATE CASCADE;
