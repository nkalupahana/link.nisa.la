import { Migration } from '@mikro-orm/migrations';

export class Migration20251103214734 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table "item" ("id" serial primary key, "slug" varchar(255) not null, "type" varchar(255) not null, "created_at" date not null, "url" varchar(255) null);`);
    this.addSql(`alter table "item" add constraint "item_slug_unique" unique ("slug");`);
    this.addSql(`create index "item_type_index" on "item" ("type");`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "item" cascade;`);
  }

}
