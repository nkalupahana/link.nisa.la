import { Migration } from '@mikro-orm/migrations';

export class Migration20251105042640 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table "visit" drop constraint "visit_item_id_foreign";`);

    this.addSql(`alter table "visit" add constraint "visit_item_id_foreign" foreign key ("item_id") references "item" ("id") on update cascade on delete cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table "visit" drop constraint "visit_item_id_foreign";`);

    this.addSql(`alter table "visit" add constraint "visit_item_id_foreign" foreign key ("item_id") references "item" ("id") on update cascade;`);
  }

}
