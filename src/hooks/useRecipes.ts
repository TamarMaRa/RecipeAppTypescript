import { useReducer, useEffect } from "react";
import DUMMY_RECIPES from "../data/dummyRecipes";
import type { Recipe } from "../types/types";

type RecipeAction =
  | { type: "ADD_RECIPE"; payload: Recipe }
  | { type: "DELETE_RECIPE"; payload: string }
  | {
      type: "EDIT_RECIPE";
      payload: { id: string; updatedData: Partial<Recipe> };
    };

const STORAGE_KEY = "recipes";

const getRecipes = () => {
  const savedRecipes = localStorage.getItem(STORAGE_KEY);
  return savedRecipes ? JSON.parse(savedRecipes) : DUMMY_RECIPES;
};

const recipesReducer = (state: Recipe[], action: RecipeAction) => {
  switch (action.type) {
    case "ADD_RECIPE":
      return [...state, action.payload];
    case "EDIT_RECIPE":
      return state.map((recipe) =>
        recipe.id === action.payload.id
          ? { ...recipe, ...action.payload.updatedData }
          : recipe,
      );
    case "DELETE_RECIPE":
      return state.filter((recipe) => recipe.id !== action.payload);
    default:
      return state;
  }
};

const useRecipes = () => {
  const [recipes, dispatch] = useReducer(recipesReducer, [], getRecipes);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
  }, [recipes]);

  const addRecipe = (newRecipe: Recipe) => {
    dispatch({
      type: "ADD_RECIPE",
      payload: newRecipe,
    });
  };

  const editRecipe = (id: string, updatedData: Partial<Recipe>) => {
    dispatch({
      type: "EDIT_RECIPE",
      payload: { id, updatedData },
    });
  };

  const deleteRecipe = (id: string) => {
    dispatch({
      type: "DELETE_RECIPE",
      payload: id,
    });
  };

  return {
    recipes,
    addRecipe,
    editRecipe,
    deleteRecipe,
  };
};

export default useRecipes;
