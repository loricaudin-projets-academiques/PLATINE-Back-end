/*
  Warnings:

  - You are about to drop the column `class_id` on the `Lesson` table. All the data in the column will be lost.
  - You are about to drop the column `room` on the `Lesson` table. All the data in the column will be lost.
  - You are about to drop the column `refresh_token` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `ressourceCode` on the `User` table. All the data in the column will be lost.
  - You are about to drop the `Class` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `semester_id` to the `Group` table without a default value. This is not possible if the table is not empty.
  - Added the required column `room_id` to the `Lesson` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "RoomType" AS ENUM ('DS', 'Amphi', 'Reunion', 'Classique', 'Informatique', 'reseau');

-- DropForeignKey
ALTER TABLE "Class" DROP CONSTRAINT "Class_created_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Class" DROP CONSTRAINT "Class_semester_id_fkey";

-- DropForeignKey
ALTER TABLE "Class" DROP CONSTRAINT "Class_updated_by_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Group" DROP CONSTRAINT "Group_class_id_fkey";

-- DropForeignKey
ALTER TABLE "Lesson" DROP CONSTRAINT "Lesson_class_id_fkey";

-- AlterTable
ALTER TABLE "Group" ADD COLUMN     "semester_id" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Lesson" DROP COLUMN "class_id",
DROP COLUMN "room",
ADD COLUMN     "room_id" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "User" DROP COLUMN "refresh_token",
DROP COLUMN "ressourceCode",
ADD COLUMN     "resourceCode" INTEGER;

-- DropTable
DROP TABLE "Class";

-- CreateTable
CREATE TABLE "Room" (
    "id_room" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "resourceCode" INTEGER NOT NULL,
    "type" "RoomType" NOT NULL,
    "created_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by_user_id" TEXT NOT NULL,
    "updated_by_user_id" TEXT,

    CONSTRAINT "Room_pkey" PRIMARY KEY ("id_room")
);

-- AddForeignKey
ALTER TABLE "Group" ADD CONSTRAINT "Group_semester_id_fkey" FOREIGN KEY ("semester_id") REFERENCES "Semester"("id_semester") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Lesson" ADD CONSTRAINT "Lesson_room_id_fkey" FOREIGN KEY ("room_id") REFERENCES "Room"("id_room") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Room" ADD CONSTRAINT "Room_created_by_user_id_fkey" FOREIGN KEY ("created_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Room" ADD CONSTRAINT "Room_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE SET NULL ON UPDATE CASCADE;
