import { RecipeContext } from "../../store/recipeProvider";
import { useContext } from "react";
import RecipeItem from "./RecipeItem";
import "./RecipesList.css";

const RecipesList = () => {
  const { recipes } = useContext(RecipeContext);

  return (
    <ul className="recipes-list">
      {recipes.map((recipe) => (
        <RecipeItem
          key={recipe.id}
          id={recipe.id}
          title={recipe.title}
          ingredients={recipe.ingredients}
          instructions={recipe.instructions}
          src={recipe.src}
        />
      ))}
    </ul>
  );
};

export default RecipesList;
