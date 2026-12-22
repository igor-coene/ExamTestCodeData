import { Router } from "express";
import db from "./db";

const router = Router();

// List all recipes
router.get("/api/recipes", async (req, res) => {
  try {
    const recipes = await db("recipes").select("*").orderBy("id", "asc");
    res.json(recipes);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Add a recipe
router.post("/api/recipes", async (req, res) => {
  try {
    const title = (req.body.title ?? "").trim();
    const minutes = Number(req.body.minutes);

    if (title === "" || !(minutes > 0)) {
      return res.status(400).json({ error: "Title and minutes are required" });
    }

    const inserted = await db("recipes")
      .insert({ title: title, minutes: minutes })
      .returning("*");
    res.status(201).json(inserted[0]);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Delete a recipe
router.delete("/api/recipes/:id", async (req, res) => {
  try {
    const recipeId = Number(req.params.id);

    const recipe = await db("recipes").where({ id: recipeId }).first();
    if (!recipe) {
      return res.status(404).json({ error: "Recipe not found" });
    }

    await db("recipes").where({ id: recipeId }).del();
    res.json(recipe);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

export default router;
