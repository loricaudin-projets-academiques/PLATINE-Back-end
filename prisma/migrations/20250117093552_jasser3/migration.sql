-- DropForeignKey
ALTER TABLE "Module" DROP CONSTRAINT "Module_created_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Module" DROP CONSTRAINT "Module_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Skill" DROP CONSTRAINT "Skill_created_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Skill" DROP CONSTRAINT "Skill_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "User_module" DROP CONSTRAINT "User_module_created_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "User_module" DROP CONSTRAINT "User_module_updated_by_user_id_fkey";

-- AlterTable
ALTER TABLE "Module" ALTER COLUMN "created_by_user_id" DROP NOT NULL,
ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Module_skill" ALTER COLUMN "created_by_user_id" DROP NOT NULL,
ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Skill" ALTER COLUMN "created_by_user_id" DROP NOT NULL,
ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "User_module" ALTER COLUMN "created_by_user_id" DROP NOT NULL,
ALTER COLUMN "updated_by_user_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Module" ADD CONSTRAINT "Module_created_by_user_id_fkey" FOREIGN KEY ("created_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Module" ADD CONSTRAINT "Module_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Skill" ADD CONSTRAINT "Skill_created_by_user_id_fkey" FOREIGN KEY ("created_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Skill" ADD CONSTRAINT "Skill_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "User_module" ADD CONSTRAINT "User_module_created_by_user_id_fkey" FOREIGN KEY ("created_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "User_module" ADD CONSTRAINT "User_module_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;
