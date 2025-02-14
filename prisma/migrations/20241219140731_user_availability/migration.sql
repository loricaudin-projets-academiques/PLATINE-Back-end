/*
  Warnings:

  - You are about to drop the column `hour` on the `Availability` table. All the data in the column will be lost.
  - Added the required column `end_hour` to the `Availability` table without a default value. This is not possible if the table is not empty.
  - Added the required column `start_hour` to the `Availability` table without a default value. This is not possible if the table is not empty.
  - Added the required column `user_id` to the `Availability` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Availability" DROP COLUMN "hour",
ADD COLUMN     "end_hour" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "start_hour" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "user_id" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Availability" ADD CONSTRAINT "Availability_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;
