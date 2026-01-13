import axios from 'axios'

const API_URL = 'http://localhost:3333'
const TOKEN_KEY = '@mini-kanban:token'

const api = axios.create({
  baseURL: API_URL,
})

export async function login(email: string, password: string) {
  const response = await api.post('/auth/login', {
    email,
    password,
  })

  const { access_token } = response.data

  // 🔑 SALVA TOKEN
  localStorage.setItem(TOKEN_KEY, access_token)

  return response.data
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function isAuthenticated(): boolean {
  return !!getToken()
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY)
}

export async function register(email: string, password: string) {
  const response = await api.post('/auth/register', {
    email,
    password,
  })

  return response.data
}
