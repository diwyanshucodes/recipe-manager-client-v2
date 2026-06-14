import { useParams } from 'react-router-dom'
import useRecipe from '../hooks/useRecipe'

function RecipeDetailPage() {
    const { id } = useParams()  // what type is id here? string or number?
    const { data: recipe, isLoading, error } = useRecipe(id)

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