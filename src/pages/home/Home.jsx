import { useEffect, useState } from "react";

import Header from "../../components/header/Header";
import Sidebar from "../../components/sideBar/SideBar";
import SearchBar from "../../components/searchBar/SearchBar";
import RecipeCard from "../../components/recipeCard/RecipeCard";
import Pagination from "../../components/pagination/Pagination";
import RecipeModal from "../../components/recipeModal/RecipeModal";

import {
  getRecipes,
  getTags, 
  searchRecipes,
  getRecipesByTag,
} from "../../services/RecipeApi";

export default function Home() {
  const [recipes, setRecipes] =
    useState([]);

  const [tags, setTags] =
    useState([]);

  const [selectedTag, setSelectedTag] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [selectedRecipe, setSelectedRecipe] =
    useState(null);

  const [page, setPage] =
    useState(1);

  const limit = 12;

  

  const loadRecipes = async () => {
    const skip =
      (page - 1) * limit;

    const res =
      await getRecipes(
        limit,
        skip
      );

    setRecipes(
      res.data.recipes
    );
  };

  const loadTags = async () => {
    const res =
      await getTags();

    setTags(res.data);
  };

  useEffect(() => {
      const loadRecipes = async () => {
    const skip =
      (page - 1) * limit;

    const res =
      await getRecipes(
        limit,
        skip
      );

    setRecipes(
      res.data.recipes
    );
  };
  loadRecipes();
    loadTags();
  }, [page, ]);
  const handleSearch = async (
    e
  ) => {
    const value =
      e.target.value;

    setSearch(value);

    if (!value)
      return loadRecipes();

    const res =
      await searchRecipes(
        value
      );

    setRecipes(
      res.data.recipes
    );
  };

  useEffect(() => {
    if (!selectedTag)
      return;

    getRecipesByTag(
      selectedTag
    ).then((res) =>
      setRecipes(
        res.data.recipes
      )
    );
  }, [selectedTag]);

  return (
    <>
      <Header />

      <div className="flex">

        <Sidebar
          tags={tags}
          selectedTag={selectedTag}
          setSelectedTag={
            setSelectedTag
          }
        />

        <main className="flex-1 p-6">

          <SearchBar
            value={search}
            onChange={
              handleSearch
            }
          />

          <div
            className="
              grid
              md:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-4
              gap-6
              mt-6
            "
          >
            {recipes.map(
              (recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  onClick={
                    setSelectedRecipe
                  }
                />
              )
            )}
          </div>

          <Pagination
            page={page}
            setPage={setPage}
          />

        </main>

      </div>

      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          onClose={() =>
            setSelectedRecipe(
              null
            )
          }
        />
      )}
    </>
  );
}