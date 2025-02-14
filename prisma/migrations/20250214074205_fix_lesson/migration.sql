-- DropForeignKey
ALTER TABLE "Lesson" DROP CONSTRAINT "Lesson_room_id_fkey";

-- DropForeignKey
ALTER TABLE "Lesson" DROP CONSTRAINT "Lesson_teacher_id_fkey";

-- AlterTable
ALTER TABLE "Lesson" ALTER COLUMN "teacher_id" DROP NOT NULL,
ALTER COLUMN "room_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Lesson" ADD CONSTRAINT "Lesson_teacher_id_fkey" FOREIGN KEY ("teacher_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Lesson" ADD CONSTRAINT "Lesson_room_id_fkey" FOREIGN KEY ("room_id") REFERENCES "Room"("id_room") ON DELETE SET NULL ON UPDATE CASCADE;
