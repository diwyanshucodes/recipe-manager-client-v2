import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import RecipeListPage from './pages/RecipeListPage'
import RecipeDetailPage from './pages/RecipeDetailPage'
import RecipeFormPage from './pages/RecipeFormPage'

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/recipes">Recipes</Link>
        <Link to="/recipes/new">Add Recipe</Link>
        <Link to="/login">Login</Link>
      </nav>
      <Routes>
        {/* you fill — four routes */}
        <Route path='/' element={<Navigate to='/login' />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/recipes' element={<RecipeListPage />} />
        <Route path='/recipes/new' element={<RecipeFormPage />} />
        <Route path='/recipes/:id' element={<RecipeDetailPage />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App