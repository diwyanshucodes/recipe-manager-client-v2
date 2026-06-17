import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useQueryClient, useMutation } from '@tanstack/react-query'
import type { IngredientInput, CreateRecipeInput } from '../api/recipes'
import { createRecipe, updateRecipe } from '../api/recipes'
import useRecipe from '../hooks/useRecipe'

function RecipeFormPage() {
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    const { id } = useParams()
    const editMode = !!id
    // simple fields
    const [title, setTitle] = useState('')
    const [category, setCategory] = useState('')
    const [description, setDescription] = useState('')
    const [prep_time, setPrep_time] = useState<number | undefined>()
    const [imageFile, setImageFile] = useState<File | undefined>()
    // ingredients is a list — what's the initial value?
    const [ingredients, setIngredients] = useState<IngredientInput[]>([
        // you fill — start with one empty ingredient row
        {
            name: "",
            amount: "",
            unit: ""
        }
    ])

    const [error, setError] = useState<string | null>(null)

    const { data: recipe } = useRecipe(id)

    useEffect(() => {
        if (recipe) {
            setTitle(recipe.title);
            setCategory(recipe?.category);
            setDescription(recipe?.description ?? '');
            setPrep_time(recipe?.prep_time);
            setIngredients(recipe.ingredients.map(i => ({ name: i.name, amount: i.amount, unit: i.unit })))

        }

    }, [recipe])


    const recipeMutation = useMutation({
        // mutationFn: (input: CreateRecipeInput) => createRecipe(input),
        mutationFn: (input: CreateRecipeInput) =>
            editMode && id ? updateRecipe(Number(id), input, imageFile) : createRecipe(input, imageFile),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['recipes'] })
            navigate('/recipes')
        },
        onError: (err) => {
            if (err instanceof Error) setError(err.message)
            else setError(editMode ? 'Failed to update recipe' : 'Failed to create recipe')
        }
    }
    )
    const handleSubmit = (e: React.SyntheticEvent) => {
        e.preventDefault()
        setError(null)
        const input: CreateRecipeInput = {
            title,
            category,
            description,
            prep_time,
            ingredients
        }
        recipeMutation.mutate(input)

    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="mx-auto max-w-xl rounded-lg bg-white p-8 shadow-md">
                <h1 className="mb-6 text-2xl font-semibold text-gray-800">
                    {editMode ? 'Update Recipe' : 'Create Recipe'}
                </h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Title"
                        className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
                    />
                    <input
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        placeholder="Category"
                        className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
                    />
                    <input
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Description"
                        className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
                    />
                    <input
                        type="number"
                        value={prep_time ?? ''}
                        onChange={(e) => setPrep_time(e.target.value ? parseInt(e.target.value) : undefined)}
                        placeholder="Prep time"
                        className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
                    />

                    <div>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setImageFile(e.target.files?.[0])}
                            className="block w-full text-sm text-gray-600"
                        />
                        {editMode && recipe?.image_url && !imageFile && (
                            <img src={recipe.image_url} alt="Current recipe" className="mt-2 h-32 w-32 rounded-md object-cover" />
                        )}
                    </div>

                    <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-700">Ingredients</p>
                        {ingredients.map((ing, index) => (
                            <div key={index} className="flex gap-2">
                                <input value={ing.name}
                                    onChange={(e) => {
                                        const updated = [...ingredients]
                                        updated[index] = { ...updated[index], name: e.target.value }
                                        setIngredients(updated)
                                    }}
                                    placeholder='Name'
                                    className="flex-1 rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none" />
                                <input value={ing.amount}
                                    onChange={(e) => {
                                        const updated = [...ingredients]
                                        updated[index] = { ...updated[index], amount: e.target.value }
                                        setIngredients(updated)
                                    }}
                                    placeholder='Amount'
                                    className="w-24 rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none" />
                                <input value={ing.unit}
                                    onChange={(e) => {
                                        const updated = [...ingredients]
                                        updated[index] = { ...updated[index], unit: e.target.value }
                                        setIngredients(updated)
                                    }}
                                    placeholder='Unit'
                                    className="w-24 rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none" />

                                {ingredients.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => setIngredients(ingredients.filter((_, i) => i !== index))}
                                        className="rounded-md bg-red-50 px-2 text-red-600 hover:bg-red-100"
                                    >
                                        ✕
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={() => setIngredients([...ingredients, { name: '', amount: '', unit: '' }])}
                        className="rounded-md bg-gray-100 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200"
                    >
                        + Add Ingredient
                    </button>

                    <button
                        disabled={recipeMutation.isPending}
                        type="submit"
                        className="w-full rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                        {recipeMutation.isPending ? 'Saving...' : (editMode ? 'Update Recipe' : 'Create Recipe')}
                    </button>
                    {error && <p className="text-sm text-red-600">{error}</p>}
                </form>
            </div>
        </div>
    )
}

export default RecipeFormPage