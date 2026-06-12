import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { IngredientInput, CreateRecipeInput } from '../api/recipes'
import { createRecipe } from '../api/recipes'

function RecipeFormPage() {
    const navigate = useNavigate()

    // simple fields
    const [title, setTitle] = useState('')
    const [category, setCategory] = useState('')
    const [description, setDescription] = useState('')
    const [prep_time, setPrep_time] = useState<number | undefined>()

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

    const handleSubmit = async (e: React.SyntheticEvent) => {
        e.preventDefault()
        setError(null)
        try {
            const input: CreateRecipeInput = {
                title,
                category,
                description,
                prep_time,
                ingredients
            }
            await createRecipe(input)
            navigate('/recipes')
        } catch (err) {
            // you fill
            if (err instanceof Error) setError(err.message);
            else setError("failed inserting recipe")
        }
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

                        {/* you fill — three inputs for name, amount, unit */}
                        {/* hint: changing one ingredient means updating that index in the array */}
                    </div>
                ))}

                <button type="button" onClick={() => setIngredients([...ingredients, { name: '', amount: '', unit: '' }])}>
                    Add Ingredient
                </button>

                <button type="submit">Create Recipe</button>
                {error && <p>{error}</p>}
            </form>
        </div >
    )
}

export default RecipeFormPage