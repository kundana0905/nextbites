export type Recipe = {
  id: string;
  title: string;
  emoji: string;
  minutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
};

export const recipes: Recipe[] = [
  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    emoji: "🍕",
    minutes: 35,
    difficulty: "Medium",
    cuisine: "Italian",
  },
  {
    id: "creamy-tomato-pasta",
    title: "Creamy Tomato Pasta",
    emoji: "🍝",
    minutes: 25,
    difficulty: "Easy",
    cuisine: "Italian",
  },
  {
    id: "veggie-tacos",
    title: "Veggie Tacos",
    emoji: "🌮",
    minutes: 20,
    difficulty: "Easy",
    cuisine: "Mexican",
  },
  {
    id: "berry-smoothie",
    title: "Berry Smoothie",
    emoji: "🥤",
    minutes: 10,
    difficulty: "Easy",
    cuisine: "Breakfast",
  },
];