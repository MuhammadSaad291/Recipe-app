import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";

export default function Header() {
  return (
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto p-6">

        <div className="flex justify-between items-center">

          <div>
            <h1 className="text-4xl font-bold text-slate-900">
              Recipe Explorer
            </h1>

            <p className="text-gray-500 mt-2">
              Discover and create amazing recipes
            </p>
          </div>

          <Link
            to="/create"
            className="bg-orange-600 text-white px-5 py-3 rounded-lg flex items-center gap-2"
          >
            <FaPlus />
            Create Recipe
          </Link>

        </div>

      </div>
    </header>
  );
}