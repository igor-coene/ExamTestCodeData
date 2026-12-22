# Ticket 2: Reviews

As a user, I can read and write reviews for a recipe.

Start from `develop`. Branch name: `feature/reviews`.

## Database

- [ ] Make a table `reviews` with: `id`, `recipeId`, `author`, `score`, `createdAt`.
- [ ] `recipeId` is a foreign key to `recipes`. Deleting a recipe also deletes its reviews.
- [ ] All columns are required. Store the date as text with `new Date().toISOString()`.
- [ ] Seed two reviews for the recipe "Spaghetti". Restarting the server does not add them again.

## API

- [ ] `GET /api/recipes/:id/reviews` returns the reviews of one recipe, newest first.
- [ ] `POST /api/recipes/:id/reviews` receives `author` and `score` and saves a review.
- [ ] The POST returns 400 when `author` is empty or `score` is not a whole number from 1 to 5.
- [ ] Both return 404 when the recipe does not exist.

## Frontend

- [ ] Make a `Review` class in `public`, like the `Recipe` class, with a `renderHTMLString` that renders one table row.
- [ ] Every recipe has a "Reviews" button. It shows a table with author, score and date, with the text "X reviews" above it.
- [ ] Clicking twice does not show the table twice.
- [ ] A form for the POST is not needed.

## Git

- [ ] One commit per part, with conventional commits.
