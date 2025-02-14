-- DropForeignKey
ALTER TABLE "Module" DROP CONSTRAINT "Module_curriculum_id_fkey";

-- AlterTable
ALTER TABLE "Module" ALTER COLUMN "curriculum_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Module" ADD CONSTRAINT "Module_curriculum_id_fkey" FOREIGN KEY ("curriculum_id") REFERENCES "Curriculum"("id_curriculum") ON DELETE SET NULL ON UPDATE CASCADE;
