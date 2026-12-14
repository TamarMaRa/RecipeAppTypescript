import { RecipeContext } from "../../store/recipeProvider";
import { useContext, useState, useMemo } from "react";
import RecipeImage from "../NewRecipe/RecipeImage";
import RecipeInfo from "../NewRecipe/RecipeInfo";
import Card from "../UI/Card";
import Button from "../UI/Button";
import ConfirmMessage from "../UI/ConfirmMessage";
import ErrorMessage from "../UI/ErrorMessage";
import Recipe from "../../models/recipe";
import "./RecipeEdit.css";

interface RecipeEditProps extends Recipe {
  finishEditing: () => void;
} 

const RecipeEdit:React.FC<RecipeEditProps> = (props) => {
  const { editRecipe } = useContext(RecipeContext);

  const [confirmEdit, setConfirmEdit] = useState(false);
  const [error, setError] = useState<{ title: string; message: string } | null>(null);

  const [title, setTitle] = useState(props.title);
  const [ingredients, setIngredients] = useState(props.ingredients);
  const [instructions, setInstructions] = useState(props.instructions);
  const [src, setSrc] = useState(props.src || null);

  const hasChanges = useMemo(() => {
    return (
      title !== props.title ||
      JSON.stringify(ingredients) !== JSON.stringify(props.ingredients) ||
      JSON.stringify(instructions) !== JSON.stringify(props.instructions) ||
      src !== (props.src || null)
    );
  }, [
    title,
    ingredients,
    instructions,
    src,
    props.title,
    props.ingredients,
    props.instructions,
    props.src,
  ]);

  const updateRecipe = () => {
    if (title.trim() === "") {
      setError({
        title: "Empty input field",
        message: "Please fill out a title",
      });
      return;
    }

    if (ingredients.length === 0 || instructions.length === 0) {
      setError({
        title: "Empty input field",
        message: "Recipe must have at least one ingredient and one instruction",
      });
      return;
    }

    const updatedData = {
      title,
      ingredients,
      instructions,
      src,
    };

    editRecipe(props.id, updatedData);
    props.finishEditing();
  };

  const titleChangeHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value);
  };

  const discardUpdate = () => {
    if (hasChanges) {
      setConfirmEdit(true);
    } else {
      props.finishEditing();
    }
  };

  const confirmDiscard = () => {
    setConfirmEdit(false);
    props.finishEditing();
  };

  const errorHandler = () => {
    setError(null);
  };

  return (
    <>
      {error && (
        <ErrorMessage
          title={error.title}
          message={error.message}
          onConfirm={errorHandler}
        />
      )}

      {confirmEdit && (
        <ConfirmMessage
          title="You have unsaved changes"
          message="Are you sure you want to discard changes?"
          confirmText="Yes, Leave"
          cancelText="No, Stay"
          onConfirm={confirmDiscard}
          onCancel={() => setConfirmEdit(false)}
        />
      )}

      <li>
        <Card className="edit-recipe">
          <div className="center-recipe">
            <h2>Edit Recipe</h2>

            <input
              placeholder="Add recipe title"
              className="edit-recipe-title"
              maxLength={25}
              value={title}
              onChange={titleChangeHandler}
            />

            <div className="edit-recipe-image-container">
              <RecipeImage file={src} setFile={setSrc} />
            </div>

            <div className="edit-recipe-content">
              <div className="edit-recipe-content-item">
                <h4>Ingredients</h4>

                <RecipeInfo
                  placeholder="Ingredient"
                  initialValues={ingredients}
                  onChange={setIngredients}
                />
              </div>

              <div className="edit-recipe-content-item">
                <h4>Instructions</h4>

                <RecipeInfo
                  placeholder="Step"
                  initialValues={instructions}
                  onChange={setInstructions}
                />
              </div>
            </div>
            <div className="edit-recipe-buttons">
              <Button onClick={discardUpdate}>Cancel</Button>
              <Button onClick={updateRecipe}>Update recipe</Button>
            </div>
          </div>
        </Card>
      </li>
    </>
  );
};

export default RecipeEdit;
