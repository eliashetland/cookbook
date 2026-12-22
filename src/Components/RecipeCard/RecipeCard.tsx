import { useState } from "react";
import { Eye } from "lucide-react";
import styles from "./RecipeCard.module.css";
import { IRecipe } from "../../Model/Recipe";




function RecipeCard(recipe: IRecipe) {
  const [imageFailed, setImageFailed] = useState(false);
  const image = recipe.imagePreviewUrl || recipe.imageUrl;
  const showImage = Boolean(image) && !imageFailed;




    return (
      <div className={`${styles.recipeCard} ${showImage ? styles.withImage : ""}`}>
        {showImage && (
          <img
            className={styles.image}
            src={image}
            alt=""
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        )}
        <h2 className={styles.header}>{recipe.title}</h2>
        <p className={styles.date}><Eye size={14} aria-label="klikk" /> {recipe.views}</p>
      </div>
    )
  }
  
  
  export default RecipeCard;