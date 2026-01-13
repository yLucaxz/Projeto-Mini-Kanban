import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { login } from '../services/auth'

export function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()

    try {
      const data = await login(email, password)

      localStorage.setItem('token', data.token)

      navigate('/tasks')
    } catch (err) {
      alert('Email ou senha inválidos')
    }
  }

  return (
    <form onSubmit={handleLogin}>
      <h1>Login</h1>

      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Senha"
      />

      <button type="submit">Entrar</button>

      {/* LINK PARA REGISTRO */}
      <p style={{ marginTop: '1rem' }}>
        Não tem uma conta?{' '}
        <Link to="/register">Criar conta</Link>
      </p>
    </form>
  )
}
