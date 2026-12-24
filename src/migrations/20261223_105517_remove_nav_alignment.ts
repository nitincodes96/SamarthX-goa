import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "header" DROP COLUMN "nav_alignment";
  DROP TYPE "public"."enum_header_nav_alignment";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_header_nav_alignment" AS ENUM('left', 'center', 'right');
  ALTER TABLE "header" ADD COLUMN "nav_alignment" "enum_header_nav_alignment" DEFAULT 'center';`)
}
