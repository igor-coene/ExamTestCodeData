# Ticket 3: Categories

As a user, I can see the category of a recipe and filter on it.

Start from `develop`. Branch name: `feature/categories`.

## Database

- [ ] Make a table `categories` with: `id`, `name`. The name is required and unique.
- [ ] Add a column `categoryId` to `recipes`. It is a foreign key to `categories` and may be empty.
- [ ] Seed three categories: "Main course", "Dessert", "Soup".
- [ ] After starting the server, "Tomato soup" has the category "Soup". This also works when the recipe already existed.

## API

- [ ] `GET /api/categories` returns all categories, sorted by name.
- [ ] `GET /api/recipes` also returns `categoryName` for every recipe. Recipes without a category are still returned.
- [ ] `GET /api/categories/:id/recipes` returns only the recipes of that category. It returns 404 when the category does not exist.

## Frontend

- [ ] Every recipe shows its category, or "No category".
- [ ] Above the list there is one button per category and a button "All". A click shows only the recipes of that category.

## Git

- [ ] One commit per part, with conventional commits.
