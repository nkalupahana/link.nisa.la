import { Migration } from '@mikro-orm/migrations';

export class Migration20251105040033 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table "visit" ("id" serial primary key, "item_id" int not null, "created_at" date not null);`);

    this.addSql(`alter table "visit" add constraint "visit_item_id_foreign" foreign key ("item_id") references "item" ("id") on update cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "visit" cascade;`);
  }

}
