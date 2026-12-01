import Link from "next/link";

export default function NavBar() {
  return (
    <header className="w-full border-b border-orange-100 bg-white px-6 py-4 dark:border-zinc-800 dark:bg-zinc-950">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl items-center justify-between"
      >
        <Link href="/" className="text-xl font-bold">
          <span aria-hidden="true">🍴 </span>
          NextBites
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link
            href="/#recipes"
            className="text-zinc-700 hover:text-orange-700 dark:text-zinc-300 dark:hover:text-orange-300"
          >
            Recipes
          </Link>
          <span className="text-zinc-500 dark:text-zinc-400">Github</span>
        </div>
      </nav>
    </header>
  );
}
