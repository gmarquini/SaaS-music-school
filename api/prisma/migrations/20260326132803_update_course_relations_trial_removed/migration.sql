/*
  Warnings:

  - The values [trial] on the enum `Instruments` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "Instruments_new" AS ENUM ('piano', 'violin', 'guitar', 'eGuitar', 'keyboard', 'singing', 'cello', 'flute', 'other');
ALTER TABLE "courses" ALTER COLUMN "instrument" TYPE "Instruments_new" USING ("instrument"::text::"Instruments_new");
ALTER TYPE "Instruments" RENAME TO "Instruments_old";
ALTER TYPE "Instruments_new" RENAME TO "Instruments";
DROP TYPE "Instruments_old";
COMMIT;
