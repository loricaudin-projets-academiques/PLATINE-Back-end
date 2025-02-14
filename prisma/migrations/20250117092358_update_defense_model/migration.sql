/*
  Warnings:

  - You are about to drop the column `jury_id` on the `Defense` table. All the data in the column will be lost.
  - Added the required column `candid_id` to the `Defense` table without a default value. This is not possible if the table is not empty.
  - Added the required column `mentor` to the `Defense` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tutor_id` to the `Defense` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Defense" DROP COLUMN "jury_id",
ADD COLUMN     "candid_id" TEXT NOT NULL,
ADD COLUMN     "mentor" TEXT NOT NULL,
ADD COLUMN     "tutor_id" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Defense" ADD CONSTRAINT "Defense_tutor_id_fkey" FOREIGN KEY ("tutor_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Defense" ADD CONSTRAINT "Defense_candid_id_fkey" FOREIGN KEY ("candid_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;
