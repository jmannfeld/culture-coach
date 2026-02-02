import React from "react";
import { useLocalStorage } from "./useLocalStorage.js";

// Built-in recipe templates
const DEFAULT_RECIPES = [
  {
    id: "sourdough-basic",
    name: "Basic Sourdough Bread",
    type: "bread",
    description: "Classic sourdough loaf with simple ingredients",
    totalTime: "24-30 hours",
    difficulty: "Medium",
    yield: "1 large loaf (960g dough)",
    ingredients: [
      "500g bread flour",
      "350g water (70% hydration)",
      "100g active starter",
      "10g salt",
    ],
    steps: [
      {
        id: 1,
        title: "Mix ingredients",
        duration: 10,
        description: "Combine flour and water, let rest 30 min (autolyse)",
        ingredients: ["500g bread flour", "350g water"],
      },
      {
        id: 2,
        title: "Add starter & salt",
        duration: 15,
        description: "Mix in starter and salt until fully incorporated",
        ingredients: ["100g active starter", "10g salt"],
      },
      {
        id: 3,
        title: "Bulk fermentation",
        duration: 240,
        description:
          "4 hours at 75-78°F, with 4 stretch-and-folds every 30 min",
      },
      {
        id: 4,
        title: "Pre-shape",
        duration: 20,
        description: "Gently shape into round, rest 20 min",
      },
      {
        id: 5,
        title: "Final shape",
        duration: 15,
        description: "Shape and place in banneton seam-side up",
      },
      {
        id: 6,
        title: "Cold proof",
        duration: 720,
        description: "12+ hours in fridge (or 2-3 hours at room temp)",
      },
      {
        id: 7,
        title: "Score & bake",
        duration: 45,
        description: "450°F covered 20 min, then uncovered 25 min until golden",
      },
    ],
    isTemplate: true,
  },
  {
    id: "high-hydration-sourdough",
    name: "High Hydration Sourdough",
    type: "bread",
    description: "Open crumb sourdough with stretch & fold technique",
    totalTime: "30-36 hours",
    difficulty: "Medium",
    yield: "1 large loaf (910g dough)",
    ingredients: [
      "450g bread flour",
      "350g water (78% hydration)",
      "100g active starter",
      "10g salt",
      "Starter feed: 25g discard, 50g flour, 50g water",
    ],
    steps: [
      {
        id: 1,
        title: "Feed starter",
        duration: 480,
        description:
          "Feed 25g starter with 50g water and 50g flour. Let rise 6-8 hours until doubled",
        ingredients: ["25g starter discard", "50g bread flour", "50g water"],
      },
      {
        id: 2,
        title: "Mix dough",
        duration: 5,
        description:
          "Mix water, salt, and 100g active starter. Add flour, mix 1-2 min to form wet dough",
        ingredients: [
          "450g bread flour",
          "350g water",
          "100g active starter",
          "10g salt",
        ],
      },
      {
        id: 3,
        title: "Rest",
        duration: 30,
        description: "Cover and rest 30 minutes",
      },
      {
        id: 4,
        title: "First stretch & fold",
        duration: 5,
        description:
          "Stretch and fold each of the four corners. Cover and rest 30 min",
      },
      {
        id: 5,
        title: "Second stretch & fold",
        duration: 5,
        description: "Repeat stretch and fold. Cover and rest 30 min",
      },
      {
        id: 6,
        title: "Third stretch & fold",
        duration: 5,
        description: "Final stretch and fold. Flip seam-side down and cover",
      },
      {
        id: 7,
        title: "Bulk fermentation",
        duration: 300,
        description:
          "Let rise 4-6 hours at room temp until almost doubled in size",
      },
      {
        id: 8,
        title: "Pre-shape",
        duration: 30,
        description:
          "Cup and pull dough into round ball. Rest uncovered 30 min. Prepare floured banneton",
      },
      {
        id: 9,
        title: "Final shape",
        duration: 10,
        description:
          "Dust with flour, flip over. Fold in half like book, turn 90°, fold again. Pinch seam closed",
      },
      {
        id: 10,
        title: "Room temp proof",
        duration: 60,
        description:
          "Place in banneton, cover. Proof 1 hour at room temp (skip if overproofed)",
      },
      {
        id: 11,
        title: "Cold proof",
        duration: 600,
        description: "Refrigerate 8-12 hours overnight",
      },
      {
        id: 12,
        title: "Preheat oven",
        duration: 30,
        description: "Preheat oven to 450°F with Dutch oven inside",
      },
      {
        id: 13,
        title: "Score & bake",
        duration: 40,
        description:
          "Flip onto parchment, score. Bake covered 20 min, then uncovered 15-20 min until golden brown",
      },
    ],
    isTemplate: true,
  },
  {
    id: "yogurt-basic",
    name: "Homemade Yogurt",
    type: "yogurt",
    description: "Creamy yogurt with any milk",
    totalTime: "10-14 hours",
    difficulty: "Easy",
    yield: "1 quart yogurt",
    ingredients: [
      "1 quart milk (any kind)",
      "2 tbsp yogurt starter (or previous batch)",
      "Optional: milk powder for thicker texture",
    ],
    steps: [
      {
        id: 1,
        title: "Heat milk",
        duration: 20,
        description: "Heat to 180°F to denature proteins (thicker yogurt)",
        ingredients: [
          "1 quart milk (any kind)",
          "Optional: milk powder for thicker texture",
        ],
      },
      {
        id: 2,
        title: "Cool milk",
        duration: 60,
        description: "Cool to 110°F (warm to touch, not hot)",
      },
      {
        id: 3,
        title: "Add starter",
        duration: 5,
        description: "Whisk in 2 tbsp yogurt starter",
        ingredients: ["2 tbsp yogurt starter (or previous batch)"],
      },
      {
        id: 4,
        title: "Incubate",
        duration: 480,
        description: "8-12 hours at 105-115°F. Longer = more tang",
      },
      {
        id: 5,
        title: "Chill",
        duration: 240,
        description: "Refrigerate 4+ hours to set and stop fermentation",
      },
    ],
    isTemplate: true,
  },
  {
    id: "pizza-dough",
    name: "Sourdough Pizza Dough",
    type: "bread",
    description: "Crispy, flavorful pizza crust",
    totalTime: "18-24 hours",
    difficulty: "Easy",
    yield: "3-4 personal pizzas (12-inch)",
    ingredients: [
      "500g bread flour",
      "325g water (65% hydration)",
      "100g active starter",
      "12g salt",
      "15g olive oil",
    ],
    steps: [
      {
        id: 1,
        title: "Mix dough",
        duration: 10,
        description: "Combine all ingredients, knead 5 min",
        ingredients: [
          "500g bread flour",
          "325g water (65% hydration)",
          "100g active starter",
          "12g salt",
          "15g olive oil",
        ],
      },
      {
        id: 2,
        title: "Bulk ferment",
        duration: 180,
        description: "3-4 hours at room temp until doubled",
      },
      {
        id: 3,
        title: "Divide & shape",
        duration: 15,
        description: "Divide into 3-4 balls, shape tight",
      },
      {
        id: 4,
        title: "Cold ferment",
        duration: 1080,
        description: "18-24 hours in fridge for flavor",
      },
      {
        id: 5,
        title: "Warm up",
        duration: 60,
        description: "1 hour at room temp before stretching",
      },
      {
        id: 6,
        title: "Stretch & top",
        duration: 10,
        description: "Stretch dough, add toppings",
      },
      {
        id: 7,
        title: "Bake",
        duration: 12,
        description: "500°F for 10-12 minutes until crispy",
      },
    ],
    isTemplate: true,
  },
  {
    id: "cultured-cream",
    name: "Cultured Cream",
    type: "cream",
    description: "Rich, tangy cream for butter or topping",
    totalTime: "12-18 hours",
    difficulty: "Easy",
    yield: "1 quart cultured cream",
    ingredients: [
      "1 quart heavy cream",
      "2 tbsp reserved yogurt (or cultured cream)",
    ],
    steps: [
      {
        id: 1,
        title: "Measure cream",
        duration: 5,
        description: "Measure 1 quart heavy cream",
        ingredients: ["1 quart heavy cream"],
      },
      {
        id: 2,
        title: "Warm to room temp",
        duration: 40,
        description: "Let cream warm to room temp (~30-45 min)",
      },
      {
        id: 3,
        title: "Add culture",
        duration: 5,
        description: "Stir in 2 Tbsp reserved yogurt",
        ingredients: ["2 tbsp reserved yogurt (or cultured cream)"],
      },
      {
        id: 4,
        title: "Cover loosely",
        duration: 2,
        description: "Cover loosely (not airtight)",
      },
      {
        id: 5,
        title: "Ferment",
        duration: 900,
        description:
          "Leave at room temp 12-18 hours. Look for slight thickening + pleasant tangy smell",
      },
    ],
    isTemplate: true,
  },
  {
    id: "butter-from-cultured-cream",
    name: "Butter from Cultured Cream",
    type: "butter",
    description: "Fresh homemade butter with incredible flavor",
    totalTime: "2-3 hours",
    difficulty: "Easy",
    yield: "~1 lb butter + buttermilk",
    ingredients: [
      "1 quart cultured cream (chilled)",
      "Ice-cold water for washing",
      "Optional: ¼ tsp salt per stick",
    ],
    steps: [
      {
        id: 1,
        title: "Chill cultured cream",
        duration: 90,
        description: "Refrigerate cultured cream 1-2 hours",
        ingredients: ["1 quart cultured cream (chilled)"],
      },
      {
        id: 2,
        title: "Churn butter",
        duration: 15,
        description:
          "Churn until butter separates from buttermilk (use mixer or jar)",
      },
      {
        id: 3,
        title: "Drain buttermilk",
        duration: 5,
        description: "Drain buttermilk (save it for baking or drinking!)",
      },
      {
        id: 4,
        title: "First wash",
        duration: 5,
        description: "Wash butter with ice-cold water, kneading gently",
        ingredients: ["Ice-cold water for washing"],
      },
      {
        id: 5,
        title: "Repeat washing",
        duration: 10,
        description:
          "Repeat wash until water runs mostly clear (2-3 more times)",
      },
      {
        id: 6,
        title: "Season",
        duration: 5,
        description:
          "Add salt if desired (¼ tsp per stick), knead to incorporate",
        ingredients: ["Optional: ¼ tsp salt per stick"],
      },
      {
        id: 7,
        title: "Shape & store",
        duration: 5,
        description: "Shape butter, wrap in parchment, and refrigerate",
      },
    ],
    isTemplate: true,
  },
  {
    id: "sourdough-tortillas",
    name: "Sourdough Tortillas",
    type: "bread",
    description: "Soft, flavorful tortillas using sourdough discard",
    totalTime: "1 hour",
    difficulty: "Easy",
    yield: "8-10 tortillas",
    ingredients: [
      "110g sourdough discard (½ cup)",
      "54g olive oil (¼ cup)",
      "80g water (⅓ cup)",
      "210g all-purpose flour (1⅔ cup)",
      "4g salt (½ tsp)",
    ],
    steps: [
      {
        id: 1,
        title: "Mix wet ingredients",
        duration: 5,
        description:
          "In large bowl, mix sourdough discard, olive oil, and water",
        ingredients: [
          "110g sourdough discard (½ cup)",
          "54g olive oil (¼ cup)",
          "80g water (⅓ cup)",
        ],
      },
      {
        id: 2,
        title: "Add dry ingredients",
        duration: 5,
        description: "Add flour and salt, mixing until dough forms",
        ingredients: ["210g all-purpose flour (1⅔ cup)", "4g salt (½ tsp)"],
      },
      {
        id: 3,
        title: "Knead dough",
        duration: 3,
        description:
          "Knead 1-2 minutes until homogeneous with no dry spots. Add 1 tbsp flour if too sticky",
      },
      {
        id: 4,
        title: "Rest dough",
        duration: 30,
        description: "Cover with damp towel and rest 30 minutes",
      },
      {
        id: 5,
        title: "Preheat skillet",
        duration: 5,
        description: "Preheat large skillet on high heat",
      },
      {
        id: 6,
        title: "Divide & flatten",
        duration: 5,
        description: "Divide into 8-10 pieces, flatten each with palm of hand",
      },
      {
        id: 7,
        title: "Roll out",
        duration: 15,
        description:
          "Roll each piece thin (¼ inch) until almost see-through. Flour surface lightly",
      },
      {
        id: 8,
        title: "Cook tortillas",
        duration: 20,
        description:
          "Cook individually on high heat ~1 min per side. Flip when bubbles appear and edges firm. Should have brown spots",
      },
      {
        id: 9,
        title: "Cool & store",
        duration: 10,
        description:
          "Allow to cool before storing in airtight container. Keep 3-5 days",
      },
    ],
    isTemplate: true,
  },
];

function uid() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

export function useRecipes() {
  const [recipes, setRecipes] = useLocalStorage("recipes", DEFAULT_RECIPES);
  const [activeRecipes, setActiveRecipes] = useLocalStorage(
    "activeRecipes",
    [],
  );

  // Start a new recipe instance
  const startRecipe = React.useCallback(
    (recipeId) => {
      const recipe = recipes.find((r) => r.id === recipeId);
      if (!recipe) return null;

      const instance = {
        id: uid(),
        recipeId: recipe.id,
        recipeName: recipe.name,
        type: recipe.type,
        startedAt: new Date().toISOString(),
        currentStep: 0,
        stepHistory: [],
        notes: "",
      };

      setActiveRecipes((prev) => [instance, ...prev]);
      return instance;
    },
    [recipes, setActiveRecipes],
  );

  // Update step progress
  const updateStep = React.useCallback(
    (instanceId, stepIndex, completed = true) => {
      setActiveRecipes((prev) =>
        prev.map((instance) => {
          if (instance.id !== instanceId) return instance;

          const update = {
            ...instance,
            currentStep: completed ? stepIndex + 1 : stepIndex,
            stepHistory: [
              ...instance.stepHistory,
              {
                step: stepIndex,
                completedAt: new Date().toISOString(),
                completed,
              },
            ],
          };

          return update;
        }),
      );
    },
    [setActiveRecipes],
  );

  // Complete a recipe
  const completeRecipe = React.useCallback(
    (instanceId, notes = "") => {
      setActiveRecipes((prev) =>
        prev.map((instance) => {
          if (instance.id !== instanceId) return instance;
          return {
            ...instance,
            completedAt: new Date().toISOString(),
            notes,
            isComplete: true,
          };
        }),
      );
    },
    [setActiveRecipes],
  );

  // Delete a recipe instance
  const deleteInstance = React.useCallback(
    (instanceId) => {
      setActiveRecipes((prev) => prev.filter((i) => i.id !== instanceId));
    },
    [setActiveRecipes],
  );

  // Add custom recipe
  const addRecipe = React.useCallback(
    (recipe) => {
      const newRecipe = {
        ...recipe,
        id: recipe.id || uid(),
        createdAt: new Date().toISOString(),
        isTemplate: false,
      };
      setRecipes((prev) => [...prev, newRecipe]);
      return newRecipe;
    },
    [setRecipes],
  );

  // Delete custom recipe
  const deleteRecipe = React.useCallback(
    (recipeId) => {
      setRecipes((prev) => prev.filter((r) => r.id !== recipeId));
    },
    [setRecipes],
  );

  const templates = React.useMemo(
    () => recipes.filter((r) => r.isTemplate),
    [recipes],
  );

  const customRecipes = React.useMemo(
    () => recipes.filter((r) => !r.isTemplate),
    [recipes],
  );

  const inProgress = React.useMemo(
    () => activeRecipes.filter((r) => !r.isComplete),
    [activeRecipes],
  );

  const completed = React.useMemo(
    () => activeRecipes.filter((r) => r.isComplete),
    [activeRecipes],
  );

  return {
    recipes,
    templates,
    customRecipes,
    activeRecipes,
    inProgress,
    completed,
    startRecipe,
    updateStep,
    completeRecipe,
    deleteInstance,
    addRecipe,
    deleteRecipe,
  };
}
