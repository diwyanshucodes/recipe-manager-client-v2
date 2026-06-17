import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import RecipeListPage from './pages/RecipeListPage'
import RecipeDetailPage from './pages/RecipeDetailPage'
import RecipeFormPage from './pages/RecipeFormPage'
import ProtectedRoute from './components/ProtectedRoute'
import { useAuth } from './context/AuthContext'

function App() {
  const { logout, user, token } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <>
      <nav className="flex items-center justify-between bg-white px-6 py-3 shadow-sm">
        <div className="flex items-center gap-6">
          <Link to="/recipes" className="text-lg font-semibold text-gray-800">Recipe Manager</Link>
          {token && (
            <>
              <Link to="/recipes" className="text-sm text-gray-600 hover:text-blue-600">Recipes</Link>
              <Link to="/recipes/new" className="text-sm text-gray-600 hover:text-blue-600">Add Recipe</Link>
            </>
          )}
        </div>
        <div className="flex items-center gap-4">
          {token ? (
            <>
              {user && <span className="text-sm text-gray-500">{user.email}</span>}
              <button onClick={handleLogout} className="rounded-md bg-gray-100 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="text-sm text-blue-600 hover:underline">Login</Link>
          )}
        </div>
      </nav>
      <Routes>
        <Route path='/' element={<Navigate to='/login' />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/register' element={<RegisterPage />} />
        <Route path='/recipes' element={<ProtectedRoute><RecipeListPage /></ProtectedRoute>} />
        <Route path='/recipes/new' element={<ProtectedRoute><RecipeFormPage /></ProtectedRoute>} />
        <Route path='/recipes/:id/edit' element={<ProtectedRoute><RecipeFormPage /></ProtectedRoute>} />
        <Route path='/recipes/:id' element={<ProtectedRoute><RecipeDetailPage /></ProtectedRoute>} />
      </Routes>
    </>
  )
}

export default App