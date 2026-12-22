import { Trash2 } from "lucide-react";
import React, { useState } from "react";
import styles from "./NewRecipeForm.module.css";

interface RecipeFormProps {
  onSubmit: (formData: IRecipeFormData) => void;
  initial?: IRecipeFormData;
  submitLabel?: string;
  onCancel: () => void;
}

interface Ingredient {
  ingredient: string;
  amount: number;
  unit: string;
}
export interface IRecipeFormData {
  title: string;
  instructions: string[];
  ingredients: Ingredient[];
  quantity: number;
  quantityUnit: string;
  imageUrl: string;
  imagePreviewUrl: string;
}

export default function NewRecipe({ onSubmit, initial, submitLabel = "Legg til", onCancel }: RecipeFormProps) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [instructions, setInstructions] = useState<string[]>(initial?.instructions ?? [""]);
  const [ingredients, setIngredients] = useState<Ingredient[]>(
    // Copies, since the inputs change these objects
    () => initial?.ingredients.map((ingredient) => ({ ...ingredient })) ?? []
  );
  const [quantity, setQuantity] = useState(initial?.quantity ?? 0);
  const [quantityUnit, setQuantityUnit] = useState(initial?.quantityUnit ?? "");
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = {
      title,
      instructions,
      ingredients,
      quantity,
      quantityUnit,
      imageUrl,
      // Keep a separate preview image unless the image itself was changed
      imagePreviewUrl:
        initial && imageUrl === initial.imageUrl ? initial.imagePreviewUrl : imageUrl,
    };
    console.log(formData);

    onSubmit(formData);
    // Pass the form data to the onSubmit function
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label>Tittel:</label>
      <input
        type="text"
        value={title}
        placeholder="Tittel"
        onChange={(e) => setTitle(e.target.value)}
      />

      <label>Steg</label>
      <ol className={styles.instructionsList}>
        {instructions.map((instruction, index) => (
          <li key={index}>
            <div className={styles.instructionsRow}>
              <input
                key={index}
                type="text"
                value={instruction}
            placeholder="(f.eks) start med det tørre"

                onChange={(e) => {
                  const newInstructions = [...instructions];
                  newInstructions[index] = e.target.value;
                  setInstructions(newInstructions);
                }}
              />

              <button
                type="button"
                onClick={() => {
                  const newInstructions = [...instructions];
                  newInstructions.splice(index, 1);
                  setInstructions(newInstructions);
                }}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={() => setInstructions([...instructions, ""])}
      >
        Legg til steg
      </button>

      <label>Ingredienser:</label>
      {ingredients.map((ingredient, index) => (
        <div key={index} className={styles.ingredientRow}>
          <input
            type="text"
            value={ingredient.ingredient}
            placeholder="Ingrediens"

            onChange={(e) => {
              const newIngredients = [...ingredients];
              newIngredients[index].ingredient = e.target.value;
              setIngredients(newIngredients);
            }}
          />
          <input
            type="number"
            step="any"
            className={styles.ingAmount}
            value={ingredient.amount}
            onChange={(e) => {
              const newIngredients = [...ingredients];
              newIngredients[index].amount = parseFloat(e.target.value);
              setIngredients(newIngredients);
            }}
          />
          <input
            type="text"
            value={ingredient.unit}
            placeholder="enhet"
            onChange={(e) => {
              const newIngredients = [...ingredients];
              newIngredients[index].unit = e.target.value;
              setIngredients(newIngredients);
            }}
          />
          <button
            type="button"
            onClick={() => {
              const newIngredients = [...ingredients];
              newIngredients.splice(index, 1);
              setIngredients(newIngredients);
            }}
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() =>
          setIngredients([
            ...ingredients,
            { ingredient: "", amount: 0, unit: "" },
          ])
        }
      >
        Legg til ingrediens
      </button>

      <label>Antall:</label>
      <div className={styles.amountRow}>
        <input
          type="number"
          step="any"
          value={quantity}
          onChange={(e) => setQuantity(parseFloat(e.target.value))}
        />
        <input
          type="text"
          placeholder="(f.eks) boller"
          value={quantityUnit}
          onChange={(e) => setQuantityUnit(e.target.value)}
        />
      </div>
      <label>Bilde URL (valgfritt):</label>
      <input
        type="text"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
      />

      <div className={styles.formActions}>
        <button type="button" className={styles.cancel} onClick={onCancel}>
          Avbryt
        </button>
        <button type="submit">{submitLabel}</button>
      </div>
    </form>
  );
}
