import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import type { RecipeWithIngredients } from '../types/index'
import { getRecipeById } from '../api/recipes'

function RecipeDetailPage() {
    const { id } = useParams()  // what type is id here? string or number?

    const [recipe, setRecipe] = useState<RecipeWithIngredients | null>(null)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        // you fill — but there's a problem
        // getRecipeById expects a number, useParams gives you a string
        // how do you convert? what if id is undefined?
        async function fetchRecipeWithId(id: string | undefined) {
            try {
                if (!id) throw new Error("Invalid id");
                const recipe_id = parseInt(id);
                if (isNaN(recipe_id)) throw new Error("Invalid id");
                const data = await getRecipeById(recipe_id);
                setRecipe(data);

            } catch (err) {
                if (err instanceof Error) setError(err.message);
                else setError("failed fetching recipe")
            }

        }
        fetchRecipeWithId(id);
    }, [id])

    if (error) return <p>{error}</p>
    if (!recipe) return <p>Loading...</p>

    return (
        <div>
            <h1>{recipe.title}</h1>
            <p>{recipe.description}</p>
      {recipe.ingredients.map(ind=>(
       <div key={ind.id}>
        <p>{ind.name}</p>
        <p>{ind.amount}</p>
        <p>{ind.unit}</p>
        </div>
      ))}
        </div>
    )
}

export default RecipeDetailPage