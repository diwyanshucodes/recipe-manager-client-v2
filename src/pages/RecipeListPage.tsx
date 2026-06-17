import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQueryClient, useMutation } from '@tanstack/react-query'
import type { Recipe } from '../types/index'
import { deleteRecipe } from '../api/recipes'
import useRecipes from '../hooks/useRecipes'
import { useDebounce } from '../hooks/useDebounce'

// --- RecipeCard component ---
interface RecipeCardProps {
    recipe: Recipe
    onDelete: (id: number) => void
    loading: boolean
}
function RecipeCard({ recipe, onDelete, loading }: RecipeCardProps) {
    return (
        <div className="rounded-lg bg-white p-4 shadow-md transition hover:shadow-lg">
            {recipe.image_url && (
                <img src={recipe.image_url} alt={recipe.title} className="mb-3 h-40 w-full rounded-md object-cover" />
            )}
            <h3 className="text-lg font-semibold text-gray-800">
                <Link to={`/recipes/${recipe.id}`} className="hover:text-blue-600">{recipe.title}</Link>
            </h3>
            <p className="text-sm text-gray-500">Category: {recipe.category}</p>
            <p className="text-sm text-gray-500">Prep time: {recipe.prep_time} min</p>
            <button
                disabled={loading}
                onClick={() => onDelete(recipe.id)}
                className="mt-3 rounded-md bg-red-50 px-3 py-1 text-sm text-red-600 hover:bg-red-100 disabled:opacity-50"
            >
                {loading ? 'Deleting...' : 'Delete'}
            </button>
        </div>
    )
}

function RecipeListPage() {
    const [deletingId, setDeletingId] = useState<number | null>(null)
    const [search, setSearch] = useState('')
    const debouncedSearch = useDebounce(search, 400)
    const { data: recipes, isLoading, error } = useRecipes(debouncedSearch)
    const queryClient = useQueryClient()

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
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="mx-auto max-w-5xl">
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-2xl font-semibold text-gray-800">My Recipes</h1>
                    <Link to="/recipes/new" className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                        + Add Recipe
                    </Link>
                </div>

                <input
                    value={search}
                    type='text'
                    placeholder='Search Recipe'
                    onChange={(e) => setSearch(e.target.value)}
                    className="mb-6 w-full max-w-sm rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
                />

                {error && <p className="text-red-600">{error.message}</p>}
                {isLoading && <p className="text-gray-500">Loading...</p>}
                {recipes?.length === 0 && <p className="text-gray-500">No recipes found</p>}

                {recipes && recipes.length > 0 && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                        {recipes.map((r) =>
                            <RecipeCard key={r.id} recipe={r}
                                loading={deletingId === r.id} onDelete={(id) => deleteMutation.mutate(id)} />
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}

export default RecipeListPage