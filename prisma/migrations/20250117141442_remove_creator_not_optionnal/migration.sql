-- DropForeignKey
ALTER TABLE "Defense" DROP CONSTRAINT "Defense_created_by_user_id_fkey";

-- AlterTable
ALTER TABLE "Defense" ALTER COLUMN "created_by_user_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Defense" ADD CONSTRAINT "Defense_created_by_user_id_fkey" FOREIGN KEY ("created_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;
