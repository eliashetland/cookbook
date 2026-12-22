import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { API } from "../../API/API";
import { IRecipe } from "../../Model/Recipe";
import Header from "../../Components/Header/Header";
import NewRecipeForm, {
  IRecipeFormData,
} from "../../Components/NewRecipe/NewRecipeForm/NewRecipeForm";
import styles from "../../Components/NewRecipe/NewRecipe.module.css";

export default function EditRecipe() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [error, setError] = useState("");

  const { data: recipe, isLoading } = useQuery({
    queryKey: [`recipe_${id}`],
    queryFn: async () => {
      const res = await API.get(`api/recipe/${id}`);
      if (!res?.data?.isOk) return null;
      return res.data.recipe as IRecipe;
    },
    staleTime: 1000 * 60 * 60 * 2,
  });

  const onSubmit = async (formData: IRecipeFormData) => {
    setError("");
    const res = await API.put(`api/recipe/${id}`, formData);
    if (!res?.data?.isOk) {
      setError("Klarte ikke å lagre endringene");
      return;
    }
    queryClient.setQueryData([`recipe_${id}`], res.data.recipe);
    queryClient.removeQueries({ queryKey: ["recipes"] });
    navigate(`/recipes/${id}`);
  };

  return (
    <>
      <Header />
      <div className={styles.body}>
        <h2 className={styles.header}>Rediger oppskrift</h2>
        {error && <p role="alert">{error}</p>}
        {isLoading && <p>Laster inn oppskrift...</p>}
        {!isLoading && !recipe && <p>Fant ikke oppskriften</p>}
        {recipe && (
          <NewRecipeForm
            key={recipe._id}
            initial={recipe}
            submitLabel="Lagre endringer"
            onSubmit={onSubmit}
            onCancel={() => navigate(`/recipes/${id}`)}
          />
        )}
      </div>
    </>
  );
}
