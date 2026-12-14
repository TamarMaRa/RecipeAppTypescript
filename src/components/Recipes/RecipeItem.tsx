import { RecipeContext } from "../../store/recipeProvider";
import { useContext, useState } from "react";
import RecipeEdit from "./RecipeEdit";
import Card from "../UI/Card";
import ConfirmMessage from "../UI/ConfirmMessage";
import Button from "../UI/Button";
import Recipe from "../../models/recipe";
import "./RecipeItem.css";

const RecipeItem: React.FC<Recipe> = (props) => {
  const { deleteRecipe } = useContext(RecipeContext);

  const [isEditing, setIsEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const finishEditing = () => {
    setIsEditing(false);
  };

  if (isEditing) {
    return <RecipeEdit {...props} finishEditing={finishEditing} />;
  }

  return (
    <>
      {confirmDelete && (
        <ConfirmMessage
          title="Confirm delete"
          message="Are you sure you want to delete this recipe?"
          confirmText="Delete recipe"
          cancelText="Cancel"
          onConfirm={() => {
            deleteRecipe(props.id);
            setConfirmDelete(false);
          }}
          onCancel={() => setConfirmDelete(false)}
        />
      )}

      <li>
        <Card className="recipe-item">
          <div>
            <div className="recipe-header-container">
              <Button onClick={() => setConfirmDelete(true)}>Delete</Button>
              <Button onClick={() => setIsEditing(true)}>Edit</Button>
            </div>

            <h2 className="recipe-item-title">{props.title}</h2>

            {props.src && (
              <div className="recipe-item-image-container">
                <img
                  src={props.src}
                  alt="recipe"
                  className="recipe-item-image"
                />
              </div>
            )}
            
            <div className="recipe-card-content">
              <div className="recipe-card-content-item">
                <h4>Ingredients</h4>
                <ul>
                  {props.ingredients.map((ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4>Instructions</h4>
                <ol>
                  {props.instructions.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Card>
      </li>
    </>
  );
};

export default RecipeItem;
