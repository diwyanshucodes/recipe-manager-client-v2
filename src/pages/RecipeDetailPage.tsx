import { Link, useParams } from 'react-router-dom'
import useRecipe from '../hooks/useRecipe'

function RecipeDetailPage() {
    const { id } = useParams()
    const { data: recipe, isLoading, error } = useRecipe(id)

    if (isLoading) return <p>Loading...</p>
    if (error) return <p>{error.message}</p>
    if (!recipe) return <p>Recipe not found</p>

    return (
        <div>
            <Link to="/recipes">← Back to Recipes</Link>
            <h1>{recipe.title}</h1>
            {recipe.image_url && (
                <img src={recipe.image_url} alt={recipe.title} width={120} />
            )}
            <p>Category: {recipe.category}</p>
            {recipe.prep_time !== undefined && <p>Prep time: {recipe.prep_time} min</p>}
            <p>{recipe.description}</p>
            <Link to={`/recipes/${id}/edit`}>Edit Recipe</Link>
            <h3>Ingredients</h3>
            {recipe.ingredients.map(ind => (
                <div key={ind.id}>
                    <p>{ind.name} — {ind.amount} {ind.unit}</p>
                </div>
            ))}
        </div>
    )
}

export default RecipeDetailPage