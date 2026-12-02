"use client";

import { useState } from "react";
import RecipeCard from "./RecipeCard";
import type { Recipe } from "../data/recipes";
import Link from "next/link";

export default function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  const [query, setQuery] = useState("");

  const visible = recipes.filter((recipe) =>
    (recipe.title + " " + recipe.cuisine)
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );

  return (
    <section id="recipes" aria-label="Recipe collection">
      <input
        type="search"
        aria-label="Search recipes or cuisines"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search recipes or cuisines..."
        className="mb-6 w-full rounded-xl border border-orange-200 bg-white px-4 py-3 text-zinc-900 outline-none placeholder:text-zinc-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
      />
      {visible.length === 0 ? (
        <p className="rounded-xl bg-orange-50 p-6 text-center text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
          No recipes match &quot;{query}&quot;. Try another search.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((recipe) => (
            <Link
              href={`/Recipe/${recipe.id}`}
              key={recipe.id}
              className="group"
            >
              <RecipeCard recipe={recipe} />
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
