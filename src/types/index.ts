export interface User{
    id : number;
    email : string;
    created_at : string;
}

export interface Recipe{
    id : number;
    title: string;
    description?: string;
    category: string;
    prep_time?: number;
    user_id: number;
    created_at: string;
    image_url?: string | null;
}

export interface Ingredient {
  id: number;
  name: string;
  amount: string;
  unit: string;
  recipe_id: number;
}
export interface RecipeWithIngredients extends Recipe {
  ingredients: Ingredient[];
}