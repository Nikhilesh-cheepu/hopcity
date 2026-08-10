-- Clear legacy email-only waitlist rows and switch to name + mobile.
DELETE FROM "WaitlistSignup";

DROP INDEX IF EXISTS "WaitlistSignup_email_key";

ALTER TABLE "WaitlistSignup" DROP COLUMN IF EXISTS "email";

ALTER TABLE "WaitlistSignup" ADD COLUMN IF NOT EXISTS "name" TEXT;
ALTER TABLE "WaitlistSignup" ADD COLUMN IF NOT EXISTS "mobileNo" TEXT;

UPDATE "WaitlistSignup" SET "name" = 'Guest' WHERE "name" IS NULL;
UPDATE "WaitlistSignup" SET "mobileNo" = CONCAT('legacy-', "id") WHERE "mobileNo" IS NULL;

ALTER TABLE "WaitlistSignup" ALTER COLUMN "name" SET NOT NULL;
ALTER TABLE "WaitlistSignup" ALTER COLUMN "mobileNo" SET NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS "WaitlistSignup_mobileNo_key" ON "WaitlistSignup"("mobileNo");
CREATE INDEX IF NOT EXISTS "WaitlistSignup_createdAt_idx" ON "WaitlistSignup"("createdAt");
