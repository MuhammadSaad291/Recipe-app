import axios from "axios";

const API = axios.create({
  baseURL: "https://dummyjson.com",
});

export const getRecipes = (limit, skip) =>
  API.get(`/recipes?limit=${limit}&skip=${skip}`);

export const getRecipeById = (id) =>
  API.get(`/recipes/${id}`);

export const searchRecipes = (query) =>
  API.get(`/recipes/search?q=${query}`);

export const getTags = () =>
  API.get("/recipes/tags");

export const getRecipesByTag = (tag) =>
  API.get(`/recipes/tag/${tag}`);

export const createRecipe = (data) =>
  API.post("/recipes/add", data);

export const updateRecipe = (id, data) =>
  API.put(`/recipes/${id}`, data);

export default API;