import type { Recipe } from "../data/recipes";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition-transform hover:-translate-y-1 dark:border-zinc-800 dark:bg-zinc-900">
      <div
        aria-hidden="true"
        className="flex aspect-[4/3] items-center justify-center bg-orange-100 text-6xl dark:bg-zinc-800"
      >
        {recipe.emoji}
      </div>
      <div className="p-5">
        <p className="text-sm font-medium text-orange-700 dark:text-orange-300">
          {recipe.cuisine}
        </p>
        <h3 className="mt-1 text-xl font-semibold">{recipe.title}</h3>
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
          <span>{recipe.minutes} min</span>
          <span aria-hidden="true">·</span>
          <span>{recipe.difficulty}</span>
        </div>
      </div>
    </article>
  );
}