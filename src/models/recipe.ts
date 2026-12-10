class Recipe {
  id: string;
  title: string;
  ingredients: string[];
  instructions: string[];
  src?: string | null;

  constructor(title: string, ingredients: string[], instructions: string[], src?: string | null) {
    this.title = title;
    this.ingredients = ingredients;
    this.instructions = instructions;
    this.src = src;
    this.id = new Date().toISOString();
  }
}

export default Recipe;

