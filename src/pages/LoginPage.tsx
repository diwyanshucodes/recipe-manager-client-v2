import { useState, useRef, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { login as loginApi } from '../api/auth'
import { useAuth } from '../context/AuthContext'

function LoginPage() {
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState('')  // can you spot the difference?
    const [error, setError] = useState<string | null>(null)
    const emailRef = useRef<HTMLInputElement>(null)
    const { login } = useAuth()
    const navigate = useNavigate()
    const handleSubmit = async (e: React.SyntheticEvent) => {
        e.preventDefault()
        setError(null)
        try {
            const data = await loginApi(email, password)
            // localStorage.setItem('token', data.token)
            login(data.token, data.user)
            // console.log('logged in:', data.user)
            navigate('/recipes')
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message)
            } else {
                setError('Something went wrong')
            }
        }
    }
    useEffect(() => { emailRef.current?.focus() }, [])
    return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 rounded-lg bg-white p-8 shadow-md">
            <h1 className="text-2xl font-semibold text-gray-800">Login</h1>
            <input
                ref={emailRef}
                type="email"
                value={email}
                placeholder='Email'
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
            />
            <input
                type="password"
                value={password}
                placeholder='Password'
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
            />
            <button type="submit" className="w-full rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                Login
            </button>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <p className="text-sm text-gray-600">
                Don't have an account? <Link to="/register" className="text-blue-600 hover:underline">Register</Link>
            </p>
        </form>
        </div>
    )
}

export default LoginPage