import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_template_settings_active_template" ADD VALUE 'template-04';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "template_settings" ALTER COLUMN "active_template" SET DATA TYPE text;
  ALTER TABLE "template_settings" ALTER COLUMN "active_template" SET DEFAULT 'template-01'::text;
  UPDATE "template_settings" SET "active_template" = 'template-01' WHERE "active_template" = 'template-04';
  DROP TYPE "public"."enum_template_settings_active_template";
  CREATE TYPE "public"."enum_template_settings_active_template" AS ENUM('template-01', 'template-02', 'template-03');
  ALTER TABLE "template_settings" ALTER COLUMN "active_template" SET DEFAULT 'template-01'::"public"."enum_template_settings_active_template";
  ALTER TABLE "template_settings" ALTER COLUMN "active_template" SET DATA TYPE "public"."enum_template_settings_active_template" USING "active_template"::"public"."enum_template_settings_active_template";`)
}
