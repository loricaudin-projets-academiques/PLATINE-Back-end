/*
  Warnings:

  - A unique constraint covering the columns `[univ_email]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "User_univ_email_key" ON "User"("univ_email");
