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
        <div>
            <form onSubmit={handleSubmit}>
                <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
                <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" />
                <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
                <input
                    type="number"
                    value={prep_time ?? ''}
                    onChange={(e) => setPrep_time(e.target.value ? parseInt(e.target.value) : undefined)}
                    placeholder="Prep time"
                />
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImageFile(e.target.files?.[0])}
                />
                {editMode && recipe?.image_url && !imageFile && (
                    <img src={recipe.image_url} alt="Current recipe" width={150} />
                )}
                {/* ingredients list */}
                {ingredients.map((ing, index) => (
                    <div key={index}>
                        <input value={ing.name}
                            onChange={(e) => {
                                const updated = [...ingredients]
                                updated[index] = { ...updated[index], name: e.target.value }
                                setIngredients(updated)
                            }}
                            placeholder='Name' />
                        <input value={ing.amount}
                            onChange={(e) => {
                                const updated = [...ingredients]
                                updated[index] = { ...updated[index], amount: e.target.value }
                                setIngredients(updated)
                            }}
                            placeholder='Amount' />
                        <input value={ing.unit}
                            onChange={(e) => {
                                const updated = [...ingredients]
                                updated[index] = { ...updated[index], unit: e.target.value }
                                setIngredients(updated)
                            }}
                            placeholder='Unit' />

                    </div>
                ))}

                <button type="button" onClick={() => setIngredients([...ingredients, { name: '', amount: '', unit: '' }])}>
                    Add Ingredient
                </button>

                <button disabled={recipeMutation.isPending} type="submit">{editMode ? 'Update Recipe' : 'Create Recipe'}</button>
                {error && <p>{error}</p>}
            </form>
        </div >
    )
}

export default RecipeFormPage