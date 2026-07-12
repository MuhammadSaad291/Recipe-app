export default function RecipeModal({
  recipe,
  onClose,
}) {
  return (
    <div
      className="
        fixed inset-0 bg-black/50
        flex justify-center items-center
      "
    >
      <div
        className="
          bg-white
          w-[700px]
          rounded-xl
          p-6
        "
      >
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-72 object-cover rounded"
        />

        <h2 className="text-3xl font-bold mt-4">
          {recipe.name}
        </h2>

        <p className="mt-3">
          Cuisine: {recipe.cuisine}
        </p>

        <h3 className="font-bold mt-5">
          Ingredients
        </h3>

        <ul className="list-disc ml-5">
          {recipe.ingredients.map(
            (item, index) => (
              <li key={index}>
                {item}
              </li>
            )
          )}
        </ul>

        <button
          onClick={onClose}
          className="
            bg-red-500
            text-white
            px-5
            py-2
            rounded
            mt-5
          "
        >
          Close
        </button>

      </div>
    </div>
  );
}