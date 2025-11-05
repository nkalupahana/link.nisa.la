import { type Options as SqliteOptions, SqliteDriver } from "@mikro-orm/sqlite";
import {
  type Options as PostgreSqlOptions,
  PostgreSqlDriver,
} from "@mikro-orm/postgresql";
import { Item } from "./app/entities/item";
import { Link } from "./app/entities/link";
import { Visit } from "./app/entities/visit";
import { Migrator } from "@mikro-orm/migrations";

const config = {
  driver: PostgreSqlDriver,
  dbName: "postgres",
  host: process.env.POSTGRES_HOST,
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  entities: [Item, Link, Visit],
  debug: true,
  extensions: [Migrator],
} satisfies SqliteOptions | PostgreSqlOptions;

export default config;
