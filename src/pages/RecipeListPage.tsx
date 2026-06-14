import { useQuery, useQueryClient } from '@tanstack/react-query'
import type { Recipe } from '../types/index'
import { getRecipes, deleteRecipe } from '../api/recipes'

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
            <button onClick={() => onDelete(recipe.id)}>Delete</button>
        </div>
    )
}

// --- RecipeListPage ---
function RecipeListPage() {

    const queryClient = useQueryClient()
    const { data: recipes, isLoading, error } = useQuery({
        queryKey: ['recipes'],
        queryFn: getRecipes
    })
    async function handleDelete(id: number) {
        await deleteRecipe(id)
        // setRecipes(recipes.filter(r => r.id !== id))
        queryClient.invalidateQueries({ queryKey: ['recipes'] })
    }
    return (
        <div>
            <h1>My Recipes</h1>
            {error && <p>{error.message}</p>}
            {isLoading && <p>Loading...</p>}
            {recipes && recipes.length > 0 &&
                recipes.map((r) =>
                    <RecipeCard key={r.id} recipe={r} onDelete={(id) => handleDelete(id)} />
                )
                //   onDelete
                //   RecipeCard calls it with the actual value
                //   inside RecipeCard: onClick={() => onDelete(recipe.id)}
                //   recipe.id (e.g. 5) gets passed → parent receives it as id → handleDelete(5)
            }
        </div>
    )
}

export default RecipeListPage