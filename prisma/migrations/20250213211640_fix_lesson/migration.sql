-- DropForeignKey
ALTER TABLE "Lesson" DROP CONSTRAINT "Lesson_module_id_fkey";

-- AlterTable
ALTER TABLE "Lesson" ALTER COLUMN "module_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Lesson" ADD CONSTRAINT "Lesson_module_id_fkey" FOREIGN KEY ("module_id") REFERENCES "Module"("id_module") ON DELETE SET NULL ON UPDATE CASCADE;
