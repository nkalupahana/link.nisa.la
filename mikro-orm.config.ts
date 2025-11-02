import { type Options, SqliteDriver } from "@mikro-orm/sqlite";
import { Item } from "./app/entities/item";
import { Link } from "./app/entities/link";

const config = {
  driver: SqliteDriver,
  dbName: "sqlite.db",
  entities: [Item, Link],
  debug: true,
} satisfies Options;

export default config;
