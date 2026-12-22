import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_template_settings_active_template" AS ENUM('editorial');
  CREATE TABLE "template_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"allow_template_switching" boolean DEFAULT false,
  	"active_template" "enum_template_settings_active_template" DEFAULT 'editorial' NOT NULL,
  	"editorial_hero_illustration_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "template_settings" ADD CONSTRAINT "template_settings_editorial_hero_illustration_id_media_id_fk" FOREIGN KEY ("editorial_hero_illustration_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "template_settings_editorial_editorial_hero_illustration_idx" ON "template_settings" USING btree ("editorial_hero_illustration_id");

  -- The current design becomes the active template; switching stays off until a super admin allows it.
  INSERT INTO "template_settings" ("allow_template_switching", "active_template", "updated_at", "created_at")
  VALUES (false, 'editorial', now(), now());`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "template_settings" CASCADE;
  DROP TYPE "public"."enum_template_settings_active_template";`)
}
