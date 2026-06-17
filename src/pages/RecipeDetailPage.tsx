import { Link, useParams } from 'react-router-dom'
import useRecipe from '../hooks/useRecipe'
function RecipeDetailPage() {
    const { id } = useParams()
    const { data: recipe, isLoading, error } = useRecipe(id)

    if (isLoading) return <p className="p-6 text-gray-500">Loading...</p>
    if (error) return <p className="p-6 text-red-600">{error.message}</p>
    if (!recipe) return <p className="p-6 text-gray-500">Recipe not found</p>

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="mx-auto max-w-2xl rounded-lg bg-white p-8 shadow-md">
                <Link to="/recipes" className="text-sm text-blue-600 hover:underline">← Back to Recipes</Link>

                {recipe.image_url && (
                    <img src={recipe.image_url} alt={recipe.title} className="my-4 h-56 w-full rounded-md object-cover" />
                )}

                <div className="mt-4 flex items-center justify-between">
                    <h1 className="text-2xl font-semibold text-gray-800">{recipe.title}</h1>
                    <Link to={`/recipes/${id}/edit`} className="rounded-md bg-blue-50 px-3 py-1 text-sm text-blue-600 hover:bg-blue-100">
                        Edit Recipe
                    </Link>
                </div>

                <p className="mt-1 text-sm text-gray-500">Category: {recipe.category}</p>
                {recipe.prep_time !== undefined && (
                    <p className="text-sm text-gray-500">Prep time: {recipe.prep_time} min</p>
                )}
                <p className="mt-4 text-gray-700">{recipe.description}</p>

                <h3 className="mt-6 mb-2 text-lg font-semibold text-gray-800">Ingredients</h3>
                <ul className="space-y-1">
                    {recipe.ingredients.map(ind => (
                        <li key={ind.id} className="text-gray-700">
                            {ind.name} — {ind.amount} {ind.unit}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
export default RecipeDetailPage