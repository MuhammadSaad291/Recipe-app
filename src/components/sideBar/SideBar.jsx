export default function Sidebar({
  tags,
  selectedTag,
  setSelectedTag,
}) {
  return (
    <aside className="w-64 bg-white border-r p-5">

      <h2 className="text-2xl font-bold mb-5">
        Recipe Tags
      </h2>

      <button
        onClick={() => setSelectedTag("")}
        className={`
          w-full mb-3 px-4 py-3 rounded-full text-left
          ${
            selectedTag === ""
              ? "bg-orange-600 text-white"
              : "bg-gray-100"
          }
        `}
      >
        All Recipes
      </button>

      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() =>
            setSelectedTag(tag)
          }
          className={`
            w-full mb-3 px-4 py-3 rounded-full text-left
            ${
              selectedTag === tag
                ? "bg-orange-600 text-white"
                : "bg-gray-100"
            }
          `}
        >
          {tag}
        </button>
      ))}

    </aside>
  );
}