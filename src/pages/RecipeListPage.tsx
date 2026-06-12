import { useState, useEffect } from 'react'
import type { Recipe } from '../types/index'
import { getRecipes } from '../api/recipes'

// --- RecipeCard component ---
interface RecipeCardProps {
    recipe: Recipe
    onDelete: (id: number) => void
}

function RecipeCard({ recipe, onDelete }: RecipeCardProps) {
    return (
        <div>
            <h3>{recipe.title}</h3>
            <p>Category : {recipe.category}</p>
            <p>Prep time : {recipe.prep_time}</p>
            <button onClick={()=>onDelete(recipe.id)}>Delete</button>
        </div>
    )
}

// --- RecipeListPage ---
function RecipeListPage() {
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [error, setError] = useState<string | null>(null)

    useEffect(() => { 
        async function fetchRecipes() {
            try {
                const data = await getRecipes();
                setRecipes(data);
            } catch (err) {
                if (err instanceof Error)
                    setError(err.message);
                else
                setError("error fetching recipes");
            }
        }
        fetchRecipes();
    }, [])

    return (
        <div>
            <h1>My Recipes</h1>
            {error && <p>{error}</p>}
      // you fill — map over recipes, render a RecipeCard for each
      {recipes.length > 0 &&
      recipes.map((r)=>
        <RecipeCard key={r.id} recipe={r} onDelete={(id)=>console.log(id)}  />
      

      )
      }
        </div>
    )
}

export default RecipeListPage