-- Backfill existing audit events before enforcing the required actor name.
-- Keep this atomic so no event can be inserted between the backfill and constraint.
BEGIN;

LOCK TABLE "AuditLog" IN ACCESS EXCLUSIVE MODE;

UPDATE "AuditLog" AS audit
SET "actorName" = COALESCE(NULLIF(BTRIM(actor."name"), ''), 'Administrador não identificado')
FROM "User" AS actor
WHERE audit."actorId" = actor."id"
  AND audit."actorName" IS NULL;

UPDATE "AuditLog"
SET "actorName" = 'Administrador não identificado'
WHERE "actorName" IS NULL;

ALTER TABLE "AuditLog" ALTER COLUMN "actorName" SET NOT NULL;

COMMIT;
