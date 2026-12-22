import Recipe from "./recipe.js";

const recipeList = document.getElementById("recipe-list") as HTMLDivElement;
const recipeForm = document.getElementById("recipe-form") as HTMLFormElement;
const errorText = document.getElementById("error") as HTMLParagraphElement;

// Sends a request to the API. Shows the error if it fails, redraws the list if it works.
async function sendRequest(path: string, method: string, body?: object): Promise<void> {
  const response = await fetch(path, {
    method: method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const data = await response.json();
    errorText.innerText = data.error;
    return;
  }

  errorText.innerText = "";
  await getRecipesAndDisplay();
}

// Gives every element with this class a click listener. The handler receives the id.
function addClickListeners(
  className: string,
  idPrefix: string,
  handler: (id: string) => void
): void {
  const elements = document.querySelectorAll(`.${className}`);
  for (const element of elements) {
    element.addEventListener("click", () => {
      handler(element.id.replace(idPrefix, ""));
    });
  }
}

async function getRecipesAndDisplay(): Promise<void> {
  const response = await fetch("/api/recipes");
  const data = await response.json();

  recipeList.innerHTML = "";
  for (const record of data) {
    const recipe = new Recipe(record.id, record.title, record.minutes);
    recipeList.insertAdjacentHTML("beforeend", recipe.renderHTMLString());
  }

  // The buttons only exist now, so the listeners are added here
  addClickListeners("recipe-delete", "recipe-delete-", deleteRecipe);
}

function addRecipe(event: Event): void {
  event.preventDefault();
  const titleInput = document.getElementById("title") as HTMLInputElement;
  const minutesInput = document.getElementById("minutes") as HTMLInputElement;

  sendRequest("/api/recipes", "POST", {
    title: titleInput.value,
    minutes: minutesInput.value,
  });
}

function deleteRecipe(id: string): void {
  sendRequest(`/api/recipes/${id}`, "DELETE");
}

function init(): void {
  recipeForm.addEventListener("submit", addRecipe);
  getRecipesAndDisplay();
}

init();
