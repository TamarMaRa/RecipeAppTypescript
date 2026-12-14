import React from "react";
import RecipeProvider from "./store/recipeProvider";
import RecipeForm from "./components/NewRecipe/RecipeForm";
import RecipesList from "./components/Recipes/RecipesList";

function App() {
  return (
    <RecipeProvider>
      <RecipeForm />
      <RecipesList />
    </RecipeProvider>
  );
}

export default App;
