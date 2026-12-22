import { Link, useNavigate, useParams } from "react-router-dom";
import useIsAuthenticated from "react-auth-kit/hooks/useIsAuthenticated";
import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { IRecipe } from "../../Model/Recipe";
import { API } from "../../API/API";
import styles from "./OneRecipe.module.css";
import Amount from "../../Components/Amount/Amount";
import Ingredients from "../../Components/Ingredients/Ingredients";
import InstructionsList from "../../Components/InstructionList/InstructionsList";
import ConfirmDialog from "../../Components/Modal/ConfirmDialog/ConfirmDialog";
import Header from "../../Components/Header/Header";
import { useQuery, useQueryClient } from "@tanstack/react-query";

function OneRecipe() {
  const { id } = useParams();
  const [factor, setFactor] = useState<number>(1);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const isAuthenticated = useIsAuthenticated();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: recipe, isLoading } = useQuery({
    queryKey: [`recipe_${id}`],
    queryFn: async () => {
      const res = await API.get(`api/recipe/${id}`);
      if (!res) return;
      if (!res.data.isOk) return;
      const fetchedRecipe: IRecipe = res.data.recipe;
      return fetchedRecipe;
    },
    staleTime: 1000 * 60 * 60 * 2,
  });

  const deleteRecipe = async () => {
    setDeleting(true);
    setError("");
    const res = await API.delete(`api/recipe/${id}`);
    if (!res?.data?.isOk) {
      setDeleting(false);
      setConfirmOpen(false);
      const reason = res ? `${res.status} ${res.data?.message ?? res.statusText}` : "ingen svar fra serveren";
      setError(`Klarte ikke å slette oppskriften (${reason})`);
      return;
    }
    queryClient.removeQueries({ queryKey: ["recipes"] });
    queryClient.removeQueries({ queryKey: [`recipe_${id}`] });
    navigate("/");
  };

  return (
    <>
      <Header />
      {confirmOpen && recipe && (
        <ConfirmDialog
          title="Slette oppskriften?"
          message={`«${recipe.title}» blir slettet for godt. Dette kan ikke angres.`}
          confirmLabel="Slett"
          busy={deleting}
          onConfirm={deleteRecipe}
          onCancel={() => setConfirmOpen(false)}
        />
      )}
      {isLoading && <div className={styles.status}>Laster inn oppskrift...</div>}
      {!isLoading && !recipe && <div className={styles.status}>Fant ikke oppskriften</div>}
      {!isLoading && recipe && (
        <div className={styles.container1}>
          <div className={styles.container2}>
            <h1>{recipe?.title}</h1>
            {isAuthenticated && (
              <div className={styles.actions}>
                <Link to={`/recipes/${id}/edit`} className={styles.action}>
                  <Pencil size={16} /> Rediger
                </Link>
                <button
                  type="button"
                  className={`${styles.action} ${styles.danger}`}
                  onClick={() => setConfirmOpen(true)}
                >
                  <Trash2 size={16} /> Slett
                </button>
              </div>
            )}
            {error && <div role="alert" className={styles.error}>{error}</div>}
            {/^https?:\/\//.test(recipe.imageUrl || recipe.imagePreviewUrl) && (
              <img
                className={styles.image}
                src={recipe.imageUrl || recipe.imagePreviewUrl}
                alt={recipe.title}
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            )}
            {recipe && (
              <Amount
                unit={recipe?.quantityUnit}
                quantity={recipe?.quantity}
                callback={(val: number) => {
                  setFactor(val / recipe.quantity);
                }}
              />
            )}

            {recipe && (
              <Ingredients ingredients={recipe?.ingredients} factor={factor} />
            )}
            {recipe && <InstructionsList instructions={recipe?.instructions} />}
          </div>
        </div>
      )}
    </>
  );
}

export default OneRecipe;
