import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   UPDATE "template_settings" SET "active_template" = COALESCE("active_template"::text, "default_template"::text)::"public"."enum_template_settings_active_template";
  ALTER TABLE "template_settings" ALTER COLUMN "active_template" SET NOT NULL;
  ALTER TABLE "template_settings" DROP COLUMN "default_template";
  DROP TYPE "public"."enum_template_settings_default_template";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_template_settings_default_template" AS ENUM('template-01', 'template-02', 'template-03', 'template-04');
  ALTER TABLE "template_settings" ADD COLUMN "default_template" "enum_template_settings_default_template" DEFAULT 'template-01' NOT NULL;
  UPDATE "template_settings" SET "default_template" = COALESCE("active_template"::text, 'template-01')::"public"."enum_template_settings_default_template";
  ALTER TABLE "template_settings" ALTER COLUMN "active_template" DROP NOT NULL;`)
}
