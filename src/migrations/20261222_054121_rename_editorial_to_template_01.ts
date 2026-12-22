import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "template_settings" RENAME COLUMN "editorial_hero_illustration_id" TO "template01_hero_illustration_id";
  ALTER TABLE "template_settings" DROP CONSTRAINT "template_settings_editorial_hero_illustration_id_media_id_fk";
  
  ALTER TABLE "template_settings" ALTER COLUMN "active_template" SET DATA TYPE text;
  ALTER TABLE "template_settings" ALTER COLUMN "active_template" SET DEFAULT 'template-01'::text;
  UPDATE "template_settings" SET "active_template" = 'template-01' WHERE "active_template" = 'editorial';
  DROP TYPE "public"."enum_template_settings_active_template";
  CREATE TYPE "public"."enum_template_settings_active_template" AS ENUM('template-01');
  ALTER TABLE "template_settings" ALTER COLUMN "active_template" SET DEFAULT 'template-01'::"public"."enum_template_settings_active_template";
  ALTER TABLE "template_settings" ALTER COLUMN "active_template" SET DATA TYPE "public"."enum_template_settings_active_template" USING "active_template"::"public"."enum_template_settings_active_template";
  DROP INDEX "template_settings_editorial_editorial_hero_illustration_idx";
  ALTER TABLE "template_settings" ADD CONSTRAINT "template_settings_template01_hero_illustration_id_media_id_fk" FOREIGN KEY ("template01_hero_illustration_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "template_settings_template01_template01_hero_illustratio_idx" ON "template_settings" USING btree ("template01_hero_illustration_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "template_settings" RENAME COLUMN "template01_hero_illustration_id" TO "editorial_hero_illustration_id";
  ALTER TABLE "template_settings" DROP CONSTRAINT "template_settings_template01_hero_illustration_id_media_id_fk";
  
  ALTER TABLE "template_settings" ALTER COLUMN "active_template" SET DATA TYPE text;
  ALTER TABLE "template_settings" ALTER COLUMN "active_template" SET DEFAULT 'editorial'::text;
  UPDATE "template_settings" SET "active_template" = 'editorial' WHERE "active_template" = 'template-01';
  DROP TYPE "public"."enum_template_settings_active_template";
  CREATE TYPE "public"."enum_template_settings_active_template" AS ENUM('editorial');
  ALTER TABLE "template_settings" ALTER COLUMN "active_template" SET DEFAULT 'editorial'::"public"."enum_template_settings_active_template";
  ALTER TABLE "template_settings" ALTER COLUMN "active_template" SET DATA TYPE "public"."enum_template_settings_active_template" USING "active_template"::"public"."enum_template_settings_active_template";
  DROP INDEX "template_settings_template01_template01_hero_illustratio_idx";
  ALTER TABLE "template_settings" ADD CONSTRAINT "template_settings_editorial_hero_illustration_id_media_id_fk" FOREIGN KEY ("editorial_hero_illustration_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "template_settings_editorial_editorial_hero_illustration_idx" ON "template_settings" USING btree ("editorial_hero_illustration_id");`)
}
