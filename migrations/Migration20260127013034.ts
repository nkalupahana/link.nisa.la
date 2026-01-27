import { Migration } from '@mikro-orm/migrations';

export class Migration20260127013034 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table \`item\` (\`id\` integer not null primary key autoincrement, \`slug\` text not null, \`type\` text not null, \`created_at\` date not null, \`url\` text null);`);
    this.addSql(`create unique index \`item_slug_unique\` on \`item\` (\`slug\`);`);
    this.addSql(`create index \`item_type_index\` on \`item\` (\`type\`);`);

    this.addSql(`create table \`visit\` (\`id\` integer not null primary key autoincrement, \`country\` text null, \`item_id\` integer not null, \`created_at\` date not null, constraint \`visit_item_id_foreign\` foreign key(\`item_id\`) references \`item\`(\`id\`) on delete cascade on update cascade);`);
    this.addSql(`create index \`visit_item_id_index\` on \`visit\` (\`item_id\`);`);
  }

}
