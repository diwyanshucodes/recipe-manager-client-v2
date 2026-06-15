// src/pages/LoginPage.test.tsx

// ─── IMPORTS ───────────────────────────────────────────────────────────────
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
// render   → mount component into fake DOM
// screen   → query what's visible (your eyes)
// fireEvent → simulate user actions
// waitFor  → wait for async DOM changes

import { describe, it, expect, vi } from 'vitest'
// describe → group related tests
// it       → one test case
// expect   → make assertions
// vi       → vitest's mock utility

import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import LoginPage from './LoginPage'
import { login as loginApi } from '../api/auth'
// import the actual function so we can mock it below

// ─── MOCK ──────────────────────────────────────────────────────────────────
vi.mock('../api/auth')
// replaces entire ../api/auth module with fakes
// every exported function becomes a vi.fn() — empty fake function
// we control what it returns in each test

// ─── HELPER ────────────────────────────────────────────────────────────────
function renderLoginPage() {
  return render(
    <AuthProvider>       // provides AuthContext → useAuth() works
      <BrowserRouter>    // provides Router context → useNavigate() works
        <LoginPage />
      </BrowserRouter>
    </AuthProvider>
  )
}
// why a helper function?
// every test needs the same wrapper — extract to avoid repeating 7 lines each time

// ─── TESTS ─────────────────────────────────────────────────────────────────
describe('LoginPage', () => {
  // describe groups all LoginPage tests together
  // output in terminal: "LoginPage > renders inputs"

  // ── TEST 1 ───────────────────────────────────────────────────────────────
  it('renders email and password inputs and login button', () => {
    // no async — nothing async happening, just checking what renders
    renderLoginPage()

    // screen.getByPlaceholderText — finds input by its placeholder attribute
    // throws if not found — test fails automatically
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument()

    // getByRole('button') — finds button element
    // { name: /login/i } — text matches "login" case insensitive
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument()
  })

  // ── TEST 2 ───────────────────────────────────────────────────────────────
  it('shows error message when login fails', async () => {
    // async test — we need to wait for error to appear after API call

    // ARRANGE — set up the fake to fail
    vi.mocked(loginApi).mockRejectedValue(new Error('Invalid credentials'))
    // mockRejectedValue = fake Promise that rejects (simulates API failure)
    // vi.mocked() = tells TypeScript this is a mocked function

    renderLoginPage()

    // ACT — simulate user typing and clicking
    // find the email input by placeholder, type into it
    fireEvent.change(screen.getByPlaceholderText('Email'), {
      target: { value: 'test@test.com' }
      // fireEvent.change simulates typing
      // target.value = what the user typed
    })

    fireEvent.change(screen.getByPlaceholderText('Password'), {
      target: { value: 'wrongpassword' }
    })

    // click the submit button
    fireEvent.click(screen.getByRole('button', { name: /login/i }))

    // ASSERT — wait for error to appear
    await waitFor(() => {
      // waitFor keeps checking this until it passes or times out (1 second default)
      // needed because: click → async API call → state update → re-render → error appears
      // without waitFor: assertion runs before re-render, fails
      expect(screen.getByText('Invalid credentials')).toBeInTheDocument()
    })
  })

  // ── TEST 3 ───────────────────────────────────────────────────────────────
//   it('disables login button while submitting', async () => {
//     // check that button is disabled during pending API call

//     // make login hang — never resolves, stays pending
//     vi.mocked(loginApi).mockImplementation(
//       () => new Promise(() => {})
//       // Promise that never resolves = simulates slow API
//     )

//     renderLoginPage()

//     fireEvent.change(screen.getByPlaceholderText('Email'), {
//       target: { value: 'test@test.com' }
//     })
//     fireEvent.change(screen.getByPlaceholderText('Password'), {
//       target: { value: 'password123' }
//     })

//     fireEvent.click(screen.getByRole('button', { name: /login/i }))

//     // button should be disabled while waiting
//     await waitFor(() => {
//       expect(screen.getByRole('button', { name: /login/i })).toBeDisabled()
//     })
//   })
})