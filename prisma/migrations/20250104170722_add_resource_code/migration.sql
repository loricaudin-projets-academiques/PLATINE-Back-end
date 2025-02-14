-- AlterTable
ALTER TABLE "Group" ADD COLUMN     "resourceCode" INTEGER;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "refresh_token" TEXT,
ADD COLUMN     "ressourceCode" INTEGER;
