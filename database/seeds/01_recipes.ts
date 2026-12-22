import type { Knex } from "knex";

const recipes = [
  { title: "Spaghetti", minutes: 30 },
  { title: "Pancakes", minutes: 20 },
  { title: "Tomato soup", minutes: 40 },
];

export async function seed(knex: Knex): Promise<void> {
  await knex("recipes").insert(recipes).onConflict("title").ignore();
}
