import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_template_settings_allowed_templates" AS ENUM('template-01', 'template-02', 'template-03', 'template-04');
  CREATE TYPE "public"."enum_template_settings_default_template" AS ENUM('template-01', 'template-02', 'template-03', 'template-04');
  CREATE TABLE "template_settings_allowed_templates" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_template_settings_allowed_templates",
  	"id" serial PRIMARY KEY NOT NULL
  );

  ALTER TABLE "template_settings" ALTER COLUMN "active_template" DROP NOT NULL;
  ALTER TABLE "template_settings" ADD COLUMN "default_template" "enum_template_settings_default_template" DEFAULT 'template-01' NOT NULL;
  ALTER TABLE "template_settings_allowed_templates" ADD CONSTRAINT "template_settings_allowed_templates_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."template_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "template_settings_allowed_templates_order_idx" ON "template_settings_allowed_templates" USING btree ("order");
  CREATE INDEX "template_settings_allowed_templates_parent_idx" ON "template_settings_allowed_templates" USING btree ("parent_id");

  UPDATE "template_settings" SET "default_template" = "active_template"::text::"public"."enum_template_settings_default_template";
  INSERT INTO "template_settings_allowed_templates" ("order", "parent_id", "value")
  SELECT t.ord, s."id", t.slug::"public"."enum_template_settings_allowed_templates"
  FROM "template_settings" s
  CROSS JOIN (VALUES (1, 'template-01'), (2, 'template-02'), (3, 'template-03'), (4, 'template-04')) AS t(ord, slug)
  WHERE s."allow_template_switching" = true;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   UPDATE "template_settings" SET "active_template" = "default_template"::text::"public"."enum_template_settings_active_template" WHERE "active_template" IS NULL;
  ALTER TABLE "template_settings" ALTER COLUMN "active_template" SET NOT NULL;
  DROP TABLE "template_settings_allowed_templates" CASCADE;
  ALTER TABLE "template_settings" DROP COLUMN "default_template";
  DROP TYPE "public"."enum_template_settings_allowed_templates";
  DROP TYPE "public"."enum_template_settings_default_template";`)
}
