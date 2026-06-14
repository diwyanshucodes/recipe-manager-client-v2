import { useState } from 'react'
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query'
import type { Recipe } from '../types/index'
import { getRecipes, deleteRecipe } from '../api/recipes'

// --- RecipeCard component ---
interface RecipeCardProps {
    recipe: Recipe
    onDelete: (id: number) => void
    loading: boolean
}

function RecipeCard({ recipe, onDelete, loading }: RecipeCardProps) {
    return (
        <div>
            <h3>{recipe.title}</h3>
            <p>Category : {recipe.category}</p>
            <p>Prep time : {recipe.prep_time}</p>
            <button disabled={loading} onClick={() => onDelete(recipe.id)}>Delete</button>
        </div>
    )
}

// --- RecipeListPage ---
function RecipeListPage() {
    const [deletingId, setDeletingId] = useState<number | null>(null)
    const queryClient = useQueryClient()
    const { data: recipes, isLoading, error } = useQuery({
        queryKey: ['recipes'],
        queryFn: getRecipes
    })
    const deleteMutation = useMutation({
        mutationFn: (id: number) => {
            setDeletingId(id)
            return deleteRecipe(id)
        },
        onSuccess: () => {
            setDeletingId(null)
            queryClient.invalidateQueries({ queryKey: ['recipes'] })
        }
    })
    return (
        <div>
            <h1>My Recipes</h1>
            {error && <p>{error.message}</p>}
            {isLoading && <p>Loading...</p>}
            {recipes && recipes.length > 0 &&
                recipes.map((r) =>
                    <RecipeCard key={r.id} recipe={r}
                        loading={deletingId === r.id} onDelete={(id) => deleteMutation.mutate(id)} />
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