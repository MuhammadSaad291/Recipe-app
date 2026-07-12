import { useState } from "react";
import { createRecipe } from "../../services/RecipeApi";

export default function CreateRecipe() {
  const [name, setName] =
    useState("");

  const submitHandler =
    async (e) => {
      e.preventDefault();

      const res =
        await createRecipe({
          name,
        });

      console.log(res.data);
    };

  return (
    <form
      onSubmit={
        submitHandler
      }
      className="p-10"
    >
      <input
        value={name}
        onChange={(e) =>
          setName(
            e.target.value
          )
        }
        placeholder="Recipe Name"
        className="
          border
          p-3
          w-full
        "
      />

      <button
        className="
          bg-orange-600
          text-white
          px-5 py-3
          rounded mt-4
        "
      >
        Create
      </button>
    </form>
  );
}