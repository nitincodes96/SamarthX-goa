import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_header_cta_button_style" AS ENUM('primary', 'secondary', 'ghost');
  CREATE TYPE "public"."enum_header_appearance_style" AS ENUM('floating', 'bar');
  CREATE TYPE "public"."enum_header_appearance_buttons_position" AS ENUM('right', 'afterNav', 'left');
  CREATE TYPE "public"."enum_header_appearance_login_style" AS ENUM('primary', 'secondary', 'ghost');
  ALTER TABLE "header" ADD COLUMN "cta_button_style" "enum_header_cta_button_style" DEFAULT 'secondary';
  ALTER TABLE "header" ADD COLUMN "appearance_style" "enum_header_appearance_style" DEFAULT 'floating';
  ALTER TABLE "header" ADD COLUMN "appearance_sticky" boolean DEFAULT true;
  ALTER TABLE "header" ADD COLUMN "appearance_bar_height" numeric DEFAULT 72;
  ALTER TABLE "header" ADD COLUMN "appearance_nav_font_size" numeric DEFAULT 15;
  ALTER TABLE "header" ADD COLUMN "appearance_buttons_position" "enum_header_appearance_buttons_position" DEFAULT 'right';
  ALTER TABLE "header" ADD COLUMN "appearance_group_logins" boolean DEFAULT true;
  ALTER TABLE "header" ADD COLUMN "appearance_login_label" varchar DEFAULT 'Login';
  ALTER TABLE "header" ADD COLUMN "appearance_login_style" "enum_header_appearance_login_style" DEFAULT 'primary';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "header" DROP COLUMN "cta_button_style";
  ALTER TABLE "header" DROP COLUMN "appearance_style";
  ALTER TABLE "header" DROP COLUMN "appearance_sticky";
  ALTER TABLE "header" DROP COLUMN "appearance_bar_height";
  ALTER TABLE "header" DROP COLUMN "appearance_nav_font_size";
  ALTER TABLE "header" DROP COLUMN "appearance_buttons_position";
  ALTER TABLE "header" DROP COLUMN "appearance_group_logins";
  ALTER TABLE "header" DROP COLUMN "appearance_login_label";
  ALTER TABLE "header" DROP COLUMN "appearance_login_style";
  DROP TYPE "public"."enum_header_cta_button_style";
  DROP TYPE "public"."enum_header_appearance_style";
  DROP TYPE "public"."enum_header_appearance_buttons_position";
  DROP TYPE "public"."enum_header_appearance_login_style";`)
}
