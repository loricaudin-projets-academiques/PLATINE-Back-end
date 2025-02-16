-- AlterTable
ALTER TABLE "User" ADD COLUMN     "created_by_user_id" TEXT;

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_created_by_user_id_fkey" FOREIGN KEY ("created_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;
