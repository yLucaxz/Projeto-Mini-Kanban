import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import '../styles/Auth.css'

export function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()

    try {
      const response = await api.post('/auth/login', {
        email,
        password,
      })

      // ✅ salva o token correto
      localStorage.setItem('token', response.data.access_token)

      // ✅ navega após login
      navigate('/tasks')
    } catch (error) {
      console.error(error)
      alert('Email ou senha inválidos')
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Login</h1>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <button type="submit">Entrar</button>
        </form>

        <p>
          Não tem conta?
          <span onClick={() => navigate('/register')}>
            Criar conta
          </span>
        </p>
      </div>
    </div>
  )
}
