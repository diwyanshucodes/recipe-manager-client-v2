import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import RecipeListPage from './pages/RecipeListPage'
import RecipeDetailPage from './pages/RecipeDetailPage'
import RecipeFormPage from './pages/RecipeFormPage'
import ProtectedRoute from './components/ProtectedRoute'
import { useAuth } from './context/AuthContext'
function App() {
 const { logout } = useAuth()
const navigate = useNavigate()

function handleLogout() {
  logout()
  navigate('/login')
}
  return (
    <>
      <nav>
        <Link to="/recipes">Recipes</Link>
        <Link to="/recipes/new">Add Recipe</Link>
        <Link to="/login">Login</Link>
        <button onClick={handleLogout}>Logout</button>
      </nav>
      <Routes>
        <Route path='/' element={<Navigate to='/login' />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/register' element={<RegisterPage />} />
        <Route path='/recipes' element={ <ProtectedRoute><RecipeListPage /></ProtectedRoute>} />
        <Route path='/recipes/new' element={<ProtectedRoute><RecipeFormPage /></ProtectedRoute>} />
        <Route path='/recipes/:id/edit' element={<ProtectedRoute><RecipeFormPage /></ProtectedRoute>} />
        <Route path='/recipes/:id' element={<ProtectedRoute><RecipeDetailPage /></ProtectedRoute>} />

      </Routes>
    </>
  )
}

export default App