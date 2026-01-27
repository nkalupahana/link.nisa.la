import { Migration } from '@mikro-orm/migrations';

export class Migration20260127044549 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table \`item\` add column \`content\` text null;`);
  }

}
