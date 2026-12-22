import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { API } from "../../API/API";
import Header from "../Header/Header";
import NewRecipeForm, { IRecipeFormData } from "./NewRecipeForm/NewRecipeForm";
import styles from "./NewRecipe.module.css";

export default function NewRecipe() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [error, setError] = useState("");

    const onSubmit = async (formdata: IRecipeFormData) => {
        setError("");
        const res = await API.post("api/recipe", formdata);
        if (!res?.data?.isOk) {
            setError("Klarte ikke å lagre oppskriften. Sjekk at alle felt utenom bilde er fylt ut.");
            return;
        }
        queryClient.removeQueries({ queryKey: ["recipes"] });
        navigate(`/recipes/${res.data.recipe._id}`);
    }

    return (
        <>
            <Header></Header>
            <div className={styles.body}>

                <h2 className={styles.header}>Ny oppskrift</h2>
                <NewRecipeForm onSubmit={onSubmit} onCancel={() => navigate("/")}/>
                {error && <p role="alert">{error}</p>}

            </div>
        </>
    );
}
