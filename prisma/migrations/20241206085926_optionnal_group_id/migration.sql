-- DropForeignKey
ALTER TABLE "User" DROP CONSTRAINT "User_id_group_fkey";

-- AlterTable
ALTER TABLE "User" ALTER COLUMN "id_group" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_id_group_fkey" FOREIGN KEY ("id_group") REFERENCES "Group"("id_group") ON DELETE SET NULL ON UPDATE CASCADE;
