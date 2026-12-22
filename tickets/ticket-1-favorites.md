# Ticket 1: Favorite recipes

As a user, I can mark a recipe as a favorite.

Start from `develop`. Branch name: `feature/favorites`.

## Database

- [ ] Add a column `isFavorite` to `recipes`. It is required and is `false` by default.
- [ ] Do not change the existing migration.
- [ ] Add a new recipe "Lasagna" (60 minutes) to the seed. It is a favorite.

## API

- [ ] `PATCH /api/recipes/:id/favorite` receives `{ "isFavorite": true }` or `{ "isFavorite": false }` and saves it.
- [ ] It returns the updated recipe.
- [ ] It returns 400 when `isFavorite` is not a boolean.
- [ ] It returns 404 when the recipe does not exist.

## Frontend

- [ ] Every recipe has a button. The text is "Add favorite" or "Remove favorite".
- [ ] A click on the button changes the favorite and the list is updated.

## Git

- [ ] One commit per part, with conventional commits.
