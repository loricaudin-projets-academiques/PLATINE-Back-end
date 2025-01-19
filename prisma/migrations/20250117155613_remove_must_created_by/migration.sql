-- DropForeignKey
ALTER TABLE "Defense_Range" DROP CONSTRAINT "Defense_Range_created_by_user_id_fkey";

-- AlterTable
ALTER TABLE "Defense_Range" ALTER COLUMN "created_by_user_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Defense_Range" ADD CONSTRAINT "Defense_Range_created_by_user_id_fkey" FOREIGN KEY ("created_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;
