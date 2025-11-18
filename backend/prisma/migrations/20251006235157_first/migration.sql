/*
  Warnings:

  - Added the required column `date_of_birth` to the `Society` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
ALTER TYPE "public"."Role" ADD VALUE 'admin';

-- AlterTable
ALTER TABLE "public"."Society" ADD COLUMN     "date_of_birth" TIMESTAMP(3) NOT NULL;
