import type { Knex } from "knex";

const config: Knex.Config = {
  client: "better-sqlite3",
  connection: { filename: "./database/data/database.sqlite" },
  useNullAsDefault: true,
  migrations: { directory: "./database/migrations" },
  seeds: { directory: "./database/seeds" },
};

export default config;
