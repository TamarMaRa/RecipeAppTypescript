import React from "react";
import useRecipes from "../hooks/useRecipes";
import Recipe from "../models/recipe";

type RecipeContextType = {
  recipes: Recipe[];
  addRecipe: (newRecipe: Recipe) => void;
  editRecipe: (id: string, updatedData: Partial<Recipe>) => void;
  deleteRecipe: (id: string) => void;
};

export const RecipeContext = React.createContext<RecipeContextType>({
  recipes: [],
  addRecipe: () => {},
  editRecipe: () => {},
  deleteRecipe: () => {},
});

const RecipeProvider: React.FC<{ children: React.ReactNode }> = (props) => {
  const { recipes, addRecipe, editRecipe, deleteRecipe } = useRecipes();

  const recipeContext: RecipeContextType = {
    recipes,
    addRecipe,
    editRecipe,
    deleteRecipe,
  };

  return (
    <RecipeContext.Provider value={recipeContext}>
      {props.children}
    </RecipeContext.Provider>
  );
};

export default RecipeProvider;
