import { useState } from "react";
import { Eye } from "lucide-react";
import styles from "./RecipeCard.module.css";
import { IRecipe } from "../../Model/Recipe";




const formatDate = new Intl.DateTimeFormat("nb-NO", {
  month: "short",
  year: "numeric",
});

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
        <div className={styles.meta}>
          <p className={styles.date}><Eye size={14} aria-label="klikk" /> {recipe.views}</p>
          {recipe.createdAt && (
            <time className={styles.date} dateTime={String(recipe.createdAt)} title={`Lagt til ${new Date(recipe.createdAt).toLocaleDateString("nb-NO")}`}>
              {formatDate.format(new Date(recipe.createdAt))}
            </time>
          )}
        </div>
      </div>
    )
  }
  
  
  export default RecipeCard;