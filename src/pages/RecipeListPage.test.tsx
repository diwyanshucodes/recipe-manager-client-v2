import { render, screen, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import RecipeListPage from './RecipeListPage'
import { getRecipes } from '../api/recipes'

vi.mock('../api/recipes')

function renderRecipeListPage() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false }
    }
  })
  return render(
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <RecipeListPage />
        </BrowserRouter>
      </QueryClientProvider>
    </AuthProvider>
  )
}

describe('RecipeListPage', () => {

  it('shows loading state initially', async () => {
    vi.mocked(getRecipes).mockImplementation(() => new Promise(() => {}))
    renderRecipeListPage()
    await waitFor(() => {
      expect(screen.getByText(/loading/i)).toBeInTheDocument()
    })
  })

  it('shows recipes after data loads', async () => {
    vi.mocked(getRecipes).mockResolvedValue([
      { id: 1, title: 'Pasta', category: 'Italian', user_id: 1, created_at: '2024', prep_time: 20, description: 'Nice pasta' },
      { id: 2, title: 'Pizza', category: 'Italian', user_id: 1, created_at: '2024', prep_time: 30, description: 'Nice pizza' },
    ])
    renderRecipeListPage()
    await waitFor(() => {
      expect(screen.getByText('Pasta')).toBeInTheDocument()
      expect(screen.getByText('Pizza')).toBeInTheDocument()
    })
  })

  it('shows error when fetch fails', async () => {
    vi.mocked(getRecipes).mockRejectedValue(new Error('Failed to fetch recipes'))
    renderRecipeListPage()
    await waitFor(() => {
      expect(screen.getByText(/failed to fetch recipes/i)).toBeInTheDocument()
    })
  })

})