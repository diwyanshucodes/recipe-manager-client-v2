import { useState } from 'react'
import { login } from '../api/auth'

function LoginPage() {
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState('')  // can you spot the difference?
    const [error, setError] = useState<string | null>(null)

    const handleSubmit = async (e: React.SyntheticEvent) => {
        e.preventDefault()
        setError(null)
        try {
            const data = await login(email, password)
            localStorage.setItem('token', data.token)
            console.log('logged in:', data.user)
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message)
            } else {
                setError('Something went wrong')
            }
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">Login</button>
            {error && <p>{error}</p>}
        </form>
    )
}

export default LoginPage