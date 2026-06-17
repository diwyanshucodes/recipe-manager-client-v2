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
        <form onSubmit={handleSubmit}>
            <input
                ref={emailRef}
                type="email"
                value={email}
                placeholder='Email'
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                type="password"
                value={password}
                placeholder='Password'
                onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit">Login</button>
            {error && <p>{error}</p>}
            <p>Don't have an account? <Link to="/register">Register</Link></p>
        </form>
    )
}

export default LoginPage