import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("recipes", (table) => {
    table.increments("id");
    table.string("title").notNullable().unique();
    table.integer("minutes").notNullable();
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable("recipes");
}
