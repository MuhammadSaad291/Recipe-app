import { FaClock } from "react-icons/fa";

export default function RecipeCard({
  recipe,
  onClick,
}) {
  return (
    <div
      onClick={() => onClick(recipe)}
      className="
        bg-white
        rounded-xl
        overflow-hidden
        shadow
        cursor-pointer
      "
    >
      <img
        src={recipe.image}
        alt={recipe.name}
        className="w-full h-52 object-cover"
      />

      <div className="p-4">

        <h2 className="font-bold text-xl">
          {recipe.name}
        </h2>

        <div className="flex gap-3 mt-2">

          <span className="flex items-center gap-1">
            <FaClock />
            {recipe.prepTimeMinutes}m
          </span>

          <span>
            ⭐ {recipe.rating}
          </span>

        </div>

        <p className="mt-3 text-gray-500">
          {recipe.cuisine}
        </p>

        <div className="flex flex-wrap gap-2 mt-4">

          {recipe.tags?.map((tag) => (
            <span
              key={tag}
              className="
                bg-gray-100
                px-2
                py-1
                rounded-full
                text-sm
              "
            >
              {tag}
            </span>
          ))}

        </div>

      </div>
    </div>
  );
}