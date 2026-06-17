import type { Recipe, RecipeWithIngredients } from "../types/index";

const BASE_URL = import.meta.env.VITE_API_URL;
function getAuthHeaders() {
  const token = localStorage.getItem("token") as string;
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}
export async function getRecipes(): Promise<Recipe[]> {
  try {
    const res = await fetch(`${BASE_URL}/api/recipes`, {
      headers: getAuthHeaders(),
    });

    if (!res.ok) {
      throw new Error("Failed to fetch recipes");
    }

    const data = (await res.json()) as { recipes: Recipe[] };
    return data.recipes;
  } catch (error) {
    if (error instanceof Error) throw error;
    throw new Error("Unknown error");
  }
}

export async function getRecipeById(
  id: number,
): Promise<RecipeWithIngredients> {
  try {
    const res = await fetch(`${BASE_URL}/api/recipes/${id}`, {
      headers: getAuthHeaders(),
    });

    if (!res.ok) {
      throw new Error("Failed to fetch recipe");
    }

    const data = (await res.json()) as { recipe: RecipeWithIngredients };
    return data.recipe;
  } catch (error) {
    if (error instanceof Error) throw error;
    throw new Error("Unknown error");
  }
}
export interface IngredientInput {
  name: string;
  amount: string;
  unit: string;
}

export interface CreateRecipeInput {
  // you fill — what fields does POST /recipes expect?
  title: string;
  description?: string;
  prep_time?: number;
  category: string;
  ingredients: IngredientInput[];
}

export async function createRecipe(input: CreateRecipeInput): Promise<Recipe> {
  // you fill — POST /recipes, needs auth header, body: JSON.stringify(input)
  try {
    const res = await fetch(`${BASE_URL}/api/recipes`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(input),
    });
    if (!res.ok) {
      throw new Error("Something went wrong. Please try again");
    }
    const data = (await res.json()) as { recipe: Recipe };
    return data.recipe;
  } catch (error) {
    if (error instanceof Error) throw error;
    throw new Error("Unknown error");
  }
}

export async function updateRecipe(
  id: number,
  input: CreateRecipeInput,
): Promise<Recipe> {
  try {
    const res = await fetch(`${BASE_URL}/api/recipes/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(input),
    });
    if (!res.ok) {
      throw new Error("Something went wrong. Please try again");
    }
    const data = (await res.json()) as { recipe: Recipe };
    return data.recipe;
  } catch (error) {
    if (error instanceof Error) throw error;
    throw new Error("Unknown error");
  }
}

export async function deleteRecipe(id: number): Promise<void> {
  // you fill — DELETE /recipes/:id, needs auth header, no body
  // return type is void — nothing comes back
  try {
    const res = await fetch(`${BASE_URL}/api/recipes/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    if (!res.ok) {
      throw new Error("Something went wrong. Please try again");
    }
  } catch (error) {
    if (error instanceof Error) throw error;
    throw new Error("Unknown error");
  }
}

/**
1. src/api/auth.ts          ← write this now
2. src/api/recipes.ts       ← add createRecipe(), deleteRecipe()
3. src/pages/LoginPage.tsx
4. src/pages/RecipeListPage.tsx
5. src/pages/RecipeDetailPage.tsx
6. src/pages/RecipeFormPage.tsx
7. src/App.tsx              ← wire up routes
 */
