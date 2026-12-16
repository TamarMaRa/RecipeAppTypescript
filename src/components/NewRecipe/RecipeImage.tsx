import { useState, useRef } from "react";
import ErrorMessage from "../UI/ErrorMessage";
import Button from "../UI/Button";
import downloadIcon from "../../assets/upload-icon.jpg";
import type { Error } from "../../types/types";
import "./RecipeImage.css";

interface RecipeImageProps {
  file: string | null;
  setFile: (file: string | null) => void;
}

const RecipeImage: React.FC<RecipeImageProps> = (props) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const handleImageChange = (file: File | null) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError({
        title: "Invalid input",
        message: "File must be a single image",
      });
      return;
    }

    props.setFile(URL.createObjectURL(file));
  };

  const handleClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      handleImageChange(event.target.files[0]);
    }
    event.target.value = "";
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    handleImageChange(event.dataTransfer.files[0]);
  };

  const errorHandler = () => {
    setError(null);
  };

  const deleteImageHandler = () => {
    props.setFile(null);
  };

  return (
    <div className="dropzone-container">
      {error && (
        <ErrorMessage
          title={error.title}
          message={error.message}
          onConfirm={errorHandler}
        />
      )}

      <div
        data-dropzone="copy"
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`image-container ${isDragging ? "dragging" : ""}`}
      >
        {!props.file ? (
          <div>
            <p>Upload image</p>
            <img src={downloadIcon} alt="upload-icon" className="upload-icon" />
          </div>
        ) : (
          <img
            src={props.file}
            alt="uploaded-image"
            className="image-container-file"
          />
        )}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        style={{ display: "none" }}
      />
      {props.file && <Button onClick={deleteImageHandler}>Remove Image</Button>}
    </div>
  );
};

export default RecipeImage;
