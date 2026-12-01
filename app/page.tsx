import RecipeGrid from "./components/RecipeGrid";
import { recipes } from "./data/recipes";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
      <div className="mb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange-700 dark:text-orange-300">
          Fresh ideas for every day
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Find your next bite.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          Simple, delicious recipes to make your next meal a little more special.
        </p>
      </div>
      <RecipeGrid recipes={recipes} />
    </main>
  );
}
