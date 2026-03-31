/*
  Warnings:

  - You are about to drop the column `phone` on the `Agent` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Agent" DROP COLUMN "phone",
ADD COLUMN     "isAdmin" BOOLEAN NOT NULL DEFAULT false;
