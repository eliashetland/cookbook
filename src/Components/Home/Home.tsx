import styles from "./Home.module.css";
import { useEffect, useMemo, useState } from "react";
import Fuse from "fuse.js";
import { Link } from "react-router-dom";
import RecipeCard from "../RecipeCard/RecipeCard";
import { IRecipe } from "../../Model/Recipe";
import { API } from "../../API/API";
import Header from "../Header/Header";
import { SortBy, SortByClass } from "../../Model/SortBy";
import FilterModal, { sortOptions } from "../Modal/FilterModal/FilterModal";
import { useQuery } from "@tanstack/react-query";

function Home() {
  const [recipes, setRecipes] = useState<IRecipe[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState(SortBy.MOSTPOPULAR);
  const [modalOpen, setModalOpen] = useState(false);

  const { data: recipesRQ, isLoading } = useQuery({
    queryKey: ["recipes"],
    queryFn: async () => {
      const res = await API.get("api/recipe");
      if (!res) return;
      if (!res.data.isOk) return;
      const fetchedRecipes: IRecipe[] = res.data.recipe;
      return fetchedRecipes;
    },
    staleTime: 1000 * 60 * 60 * 2,
  })

  useEffect(() => {
    if (!recipesRQ) return;
    setRecipes(SortByClass.sort(SortBy.MOSTPOPULAR, recipesRQ));
  }, [recipesRQ])

  const fuse = useMemo(
    () => new Fuse(recipes, { keys: ["title"], threshold: 0.35, ignoreLocation: true }),
    [recipes]
  );

  // A search is ordered by best match, otherwise by the chosen sorting
  const filteredRecipes = search.trim()
    ? fuse.search(search.trim()).map((result) => result.item)
    : recipes;

  const closeModal = (sortBy: SortBy) => {
    setModalOpen(false);
    setFilter(sortBy);
    setRecipes(SortByClass.sort(sortBy, [...recipes]));
  };

  const { label: sortLabel, Icon: SortIcon } = sortOptions[filter];

  return (
    <>
      <Header />
      {modalOpen && (
        <FilterModal onClose={closeModal} lastSortBy={filter}></FilterModal>
      )}

      <div className={styles.body}>
        <div className={styles.content}>
          <h2 className={styles.title}>Oppskrifter</h2>
          <div className={styles.searchBar}>
            <input
              type="text"
              placeholder="Søk etter oppskrift"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
            <button
              className={styles.filterButton}
              onClick={() => setModalOpen(true)}
              aria-label={`Sorter: ${sortLabel}`}
              title={`Sorter: ${sortLabel}`}
            >
              <SortIcon size={18} />
            </button>
          </div>

          <ul className={styles.recipeList}>
            {isLoading && ( <li className={styles.listElement}>
              <div className={styles.noRecipes}>
                <h2 className={styles.header}>Laster inn oppskrifter...</h2>
              </div>
            </li>)}
            
            { filteredRecipes?.map((recipe: IRecipe) => (
                <li key={recipe._id} className={styles.listElement}>
                  <Link
                    className={styles.recipeLink}
                    to={`/recipes/${recipe._id}`}
                  >
                    <RecipeCard {...recipe} />
                  </Link>
                </li>
              ))}
            {!isLoading && filteredRecipes?.length === 0 && (
              <li className={styles.listElement}>
                <div className={styles.noRecipes}>
                  <h2 className={styles.header}>Ingen oppskrifter funnet</h2>
                </div>
              </li>
            )}
          </ul>
        </div>
      </div>
    </>
  );
}

export default Home;
