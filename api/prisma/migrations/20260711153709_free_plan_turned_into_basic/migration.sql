/*
  Warnings:

  - The values [free] on the enum `Plan` will be removed. If these variants are still used in the database, this will fail.
  - The `subscriptionPlan` column on the `users` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "Plan_new" AS ENUM ('basic', 'premium');
ALTER TABLE "users" ALTER COLUMN "subscriptionPlan" TYPE "Plan_new" USING ("subscriptionPlan"::text::"Plan_new");
ALTER TYPE "Plan" RENAME TO "Plan_old";
ALTER TYPE "Plan_new" RENAME TO "Plan";
DROP TYPE "Plan_old";
COMMIT;

-- AlterTable
ALTER TABLE "users" DROP COLUMN "subscriptionPlan",
ADD COLUMN     "subscriptionPlan" "Plan" NOT NULL DEFAULT 'basic';
