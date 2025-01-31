-- CreateTable
CREATE TABLE "Lesson_group" (
    "lesson_id" TEXT NOT NULL,
    "group_id" TEXT NOT NULL,
    "created_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by_user_id" TEXT NOT NULL,
    "updated_by_user_id" TEXT,

    CONSTRAINT "Lesson_group_pkey" PRIMARY KEY ("lesson_id","group_id")
);

-- AddForeignKey
ALTER TABLE "Lesson_group" ADD CONSTRAINT "Lesson_group_lesson_id_fkey" FOREIGN KEY ("lesson_id") REFERENCES "Lesson"("id_lesson") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Lesson_group" ADD CONSTRAINT "Lesson_group_group_id_fkey" FOREIGN KEY ("group_id") REFERENCES "Group"("id_group") ON DELETE RESTRICT ON UPDATE CASCADE;
