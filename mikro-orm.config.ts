import { type Options as SqliteOptions, SqliteDriver } from "@mikro-orm/sqlite";
import { Item } from "./app/entities/item";
import { Link } from "./app/entities/link";
import { Visit } from "./app/entities/visit";
import { Paste } from "./app/entities/paste";
import { Migrator } from "@mikro-orm/migrations";

const config = {
  driver: SqliteDriver,
  dbName: process.env.DB_PATH || "sqlite.db",
  entities: [Item, Link, Visit, Paste],
  debug: process.env.NODE_ENV === "development",
  extensions: [Migrator],
} satisfies SqliteOptions;

export default config;
