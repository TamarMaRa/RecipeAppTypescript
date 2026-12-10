import React from "react";
import RecipeProvider from "./store/recipeProvider";
import RecipeForm from "./components/NewRecipe/RecipeForm";

function App() {
  return (
    <RecipeProvider>
      <RecipeForm />
    </RecipeProvider>
  );
}

export default App;
