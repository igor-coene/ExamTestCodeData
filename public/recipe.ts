export default class Recipe {
  id: number;
  title: string;
  minutes: number;

  constructor(id: number, title: string, minutes: number) {
    this.id = id;
    this.title = title;
    this.minutes = minutes;
  }

  renderHTMLString(): string {
    return `
      <div class="recipe">
        <h2>${this.title}</h2>
        <p>${this.minutes} minutes</p>
        <button class="recipe-delete" id="recipe-delete-${this.id}">Delete</button>
      </div>`;
  }
}
