import { type Options, PostgreSqlDriver } from "@mikro-orm/postgresql";
import { TsMorphMetadataProvider } from "@mikro-orm/reflection";

const config = {
  driver: PostgreSqlDriver,
  dbName: "postgres",
  entities: ["build/server/*.d.ts"],
  entitiesTs: ["app/entities/*.ts"],
  metadataProvider: TsMorphMetadataProvider,
  debug: true,
  preferTs: true,
} satisfies Options;

export default config;
