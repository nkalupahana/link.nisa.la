import { defineConfig } from "@mikro-orm/postgresql";
import cliConfig from "../mikro-orm.config";
import { Item } from "./entities";

const config = defineConfig({
  ...cliConfig,
  entitiesTs: [Item],
});

export default config;
