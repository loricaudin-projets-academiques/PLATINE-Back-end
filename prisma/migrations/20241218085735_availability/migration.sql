-- CreateEnum
CREATE TYPE "Availability_status" AS ENUM ('available', 'lowUnavailable', 'hightUnavailable');

-- CreateEnum
CREATE TYPE "DayWeek" AS ENUM ('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday');

-- CreateTable
CREATE TABLE "Availability" (
    "id_availability" TEXT NOT NULL,
    "status" "Availability_status" NOT NULL,
    "day" "DayWeek" NOT NULL,
    "hour" TEXT NOT NULL,
    "created_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by_user_id" TEXT NOT NULL,
    "updated_by_user_id" TEXT NOT NULL,

    CONSTRAINT "Availability_pkey" PRIMARY KEY ("id_availability")
);

-- AddForeignKey
ALTER TABLE "Availability" ADD CONSTRAINT "Availability_created_by_user_id_fkey" FOREIGN KEY ("created_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Availability" ADD CONSTRAINT "Availability_updated_by_user_id_fkey" FOREIGN KEY ("updated_by_user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;
