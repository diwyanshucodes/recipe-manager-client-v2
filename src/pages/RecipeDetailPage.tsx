import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
import { getRecipeById } from '../api/recipes'

function RecipeDetailPage() {
    const { id } = useParams()  // what type is id here? string or number?
    const { data: recipe, isLoading, error } = useQuery({
        queryKey: ['recipes', id],
        queryFn: () => getRecipeById(Number(id)),
        enabled: !!id && !isNaN(Number(id))
    })

    if (isLoading) return <p>Loading...</p>
    if (error) return <p>{error.message}</p>
    if (!recipe) return <p>Recipe not found</p>

    return (
        <div>
            <h1>{recipe.title}</h1>
            <p>{recipe.description}</p>
            {recipe.ingredients.map(ind => (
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