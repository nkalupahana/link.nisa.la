import { Migration } from '@mikro-orm/migrations';

export class Migration20251105040318 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table "visit" add column "country" varchar(255) null;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table "visit" drop column "country";`);
  }

}
