export default function Pagination({
  page,
  setPage,
}) {
  return (
    <div className="flex gap-3 mt-8">

      <button
        disabled={page === 1}
        onClick={() =>
          setPage(page - 1)
        }
        className="
          bg-gray-200
          px-4 py-2 rounded
        "
      >
        Prev
      </button>

      <span>
        Page {page}
      </span>

      <button
        onClick={() =>
          setPage(page + 1)
        }
        className="
          bg-orange-600
          text-white
          px-4 py-2 rounded
        "
      >
        Next
      </button>

    </div>
  );
}