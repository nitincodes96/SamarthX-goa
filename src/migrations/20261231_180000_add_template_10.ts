import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_template_settings_active_template" ADD VALUE IF NOT EXISTS 'template-10';
  ALTER TYPE "public"."enum_template_settings_allowed_templates" ADD VALUE IF NOT EXISTS 'template-10';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DELETE FROM "template_settings_allowed_templates" WHERE "value" = 'template-10';
  ALTER TABLE "template_settings_allowed_templates" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_template_settings_allowed_templates";
  CREATE TYPE "public"."enum_template_settings_allowed_templates" AS ENUM('template-01', 'template-02', 'template-03', 'template-04', 'template-05', 'template-06', 'template-07', 'template-08', 'template-09');
  ALTER TABLE "template_settings_allowed_templates" ALTER COLUMN "value" SET DATA TYPE "public"."enum_template_settings_allowed_templates" USING "value"::"public"."enum_template_settings_allowed_templates";
  ALTER TABLE "template_settings" ALTER COLUMN "active_template" SET DATA TYPE text;
  ALTER TABLE "template_settings" ALTER COLUMN "active_template" SET DEFAULT 'template-01'::text;
  UPDATE "template_settings" SET "active_template" = 'template-01' WHERE "active_template" = 'template-10';
  DROP TYPE "public"."enum_template_settings_active_template";
  CREATE TYPE "public"."enum_template_settings_active_template" AS ENUM('template-01', 'template-02', 'template-03', 'template-04', 'template-05', 'template-06', 'template-07', 'template-08', 'template-09');
  ALTER TABLE "template_settings" ALTER COLUMN "active_template" SET DEFAULT 'template-01'::"public"."enum_template_settings_active_template";
  ALTER TABLE "template_settings" ALTER COLUMN "active_template" SET DATA TYPE "public"."enum_template_settings_active_template" USING "active_template"::"public"."enum_template_settings_active_template";`)
}
