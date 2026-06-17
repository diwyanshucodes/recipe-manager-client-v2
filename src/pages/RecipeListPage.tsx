import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useQueryClient, useMutation } from '@tanstack/react-query'
import type { Recipe } from '../types/index'
import { deleteRecipe } from '../api/recipes'
import useRecipes from '../hooks/useRecipes'

// --- RecipeCard component ---
interface RecipeCardProps {
    recipe: Recipe
    onDelete: (id: number) => void
    loading: boolean
}

function RecipeCard({ recipe, onDelete, loading }: RecipeCardProps) {
    return (
        <div>
           <h3><Link to={`/recipes/${recipe.id}`}>{recipe.title}</Link></h3>
            {recipe.image_url && (
                <img src={recipe.image_url} alt={recipe.title} width={120} />
            )}
            <p>Category : {recipe.category}</p>
            <p>Prep time : {recipe.prep_time}</p>
            <button disabled={loading} onClick={() => onDelete(recipe.id)}>Delete</button>
        </div>
    )
}

// --- RecipeListPage ---
function RecipeListPage() {
    const [deletingId, setDeletingId] = useState<number | null>(null)
    const { data: recipes, isLoading, error } = useRecipes();
    const queryClient = useQueryClient()
    const [search, setSearch] = useState('')



    const filteredRecipes = useMemo(() => {
        return recipes?.filter(r =>
            r.title.toLowerCase().includes(search.toLowerCase())
        )
    }, [recipes, search])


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
            {recipes && <input value={search} type='text' placeholder='Search Recipe' onChange={(e) => setSearch(e.target.value)}></input>}
            {filteredRecipes?.length === 0 && <p>No recipes found</p>}
            {filteredRecipes && filteredRecipes.length > 0 &&
                filteredRecipes.map((r) =>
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