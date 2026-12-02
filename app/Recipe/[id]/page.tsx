import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getRecipe, recipes } from "../../data/recipes";

export function generateStaticParams() {
  return recipes.map((recipe) => ({ id: recipe.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const recipe = getRecipe(id);

  return {
    title: recipe ? `${recipe.title} · NextBites` : "Recipe not found · NextBites",
  };
}

export default async function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = getRecipe(id);
  if (!recipe) notFound();

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-12">
      <Link
        href="/#recipes"
        className="mb-8 inline-flex text-sm font-semibold text-orange-700 hover:text-orange-800 dark:text-orange-300"
      >
        ← All recipes
      </Link>

      <article className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div
          aria-hidden="true"
          className="flex aspect-[16/7] items-center justify-center bg-orange-100 text-8xl dark:bg-zinc-800"
        >
          {recipe.emoji}
        </div>

        <div className="p-6 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-700 dark:text-orange-300">
            {recipe.cuisine}
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            {recipe.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
            {recipe.blurb}
          </p>
          <div className="mt-5 flex gap-4 text-sm font-medium text-zinc-700 dark:text-zinc-300">
            <span>{recipe.minutes} minutes</span>
            <span aria-hidden="true">·</span>
            <span>{recipe.difficulty}</span>
          </div>

          <div className="mt-10 grid gap-10 md:grid-cols-[1fr_1.25fr]">
            <section aria-labelledby="ingredients-heading">
              <h2 id="ingredients-heading" className="text-2xl font-bold">
                Ingredients
              </h2>
              <ul className="mt-4 space-y-3 text-zinc-700 dark:text-zinc-300">
                {recipe.ingredients.map((ingredient) => (
                  <li
                    key={ingredient}
                    className="rounded-xl bg-orange-50 px-4 py-3 dark:bg-zinc-800"
                  >
                    {ingredient}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="steps-heading">
              <h2 id="steps-heading" className="text-2xl font-bold">
                Method
              </h2>
              <ol className="mt-4 space-y-4">
                {recipe.steps.map((step, index) => (
                  <li key={step} className="flex gap-4 text-zinc-700 dark:text-zinc-300">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-600 text-sm font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="pt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
