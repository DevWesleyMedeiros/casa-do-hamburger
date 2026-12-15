/*
  Warnings:

  - Made the column `actorName` on table `AuditLog` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "AuditLog" ALTER COLUMN "actorName" SET NOT NULL;
