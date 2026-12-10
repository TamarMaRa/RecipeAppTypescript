
import { useState, useRef } from "react";
import "./RecipeInfo.css";

interface RecipeInfoProps {
  initialValues?: string[];
  title: string;
  placeholder: string;
  onChange: (values: string[]) => void;
} 

const RecipeInfo: React.FC<RecipeInfoProps> = (props) => {
  const nextId = useRef<number>((props.initialValues?.length || 0) + 2);

  const [items, setItems] = useState<{ id: number; value: string }[]>(() => {
    const initialItems: string[] = props.initialValues || [];

    return [
      ...initialItems.map((value, index) => ({
        id: index + 1,
        value: value,
      })),
      {
        id: initialItems.length + 1,
        value: "",
      },
    ];
  });

  const handleChange = (id: number, value: string) => {
    const index = items.findIndex((item) => item.id === id);

    let updated: { id: number; value: string }[];

    if (value === "" && index !== items.length - 1) {
      updated = items.filter((item) => item.id !== id);
    } else {
      updated = items.map((item) =>
        item.id === id ? { ...item, value } : item,
      );

      const lastItem = updated[updated.length - 1];

      if (lastItem.value.trim() !== "") {
        updated.push({
          id: nextId.current++,
          value: "",
        });
      }
    }

    setItems(updated);

    props.onChange(
      updated
        .filter((item) => item.value.trim() !== "")
        .map((item) => item.value.trim()),
    );
  };

  return (
    <div className="input-list-container">
      {items.map((item, index) => (
        <input
          key={item.id}
          type="text"
          placeholder={`${props.placeholder} ${index + 1}`}
          value={item.value}
          className="input-info"
          onChange={(event) =>
            handleChange(item.id, event.target.value)
          }
        />
      ))}
    </div>
  );
};

export default RecipeInfo;
