-- AlterEnum
ALTER TYPE "StatusCompany" ADD VALUE 'OTHER';

-- AlterTable
ALTER TABLE "Contact" ALTER COLUMN "status" SET DEFAULT 'OTHER';
