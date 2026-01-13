import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../services/api'

export function Register() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()

    try {
      setLoading(true)

      await api.post('/auth/register', {
        email,
        password,
      })

      alert('Cadastro realizado com sucesso!')
      navigate('/login')
    } catch (error) {
      alert('Erro ao cadastrar. Verifique email e senha.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleRegister}>
      <h1>Cadastro</h1>

      <input
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Email"
        type="email"
        required
      />

      <input
        value={password}
        onChange={e => setPassword(e.target.value)}
        placeholder="Senha (mín. 6 caracteres)"
        type="password"
        minLength={6}
        required
      />

      <button type="submit" disabled={loading}>
        {loading ? 'Cadastrando...' : 'Cadastrar'}
      </button>

      <p>
        Já tem conta? <Link to="/login">Fazer login</Link>
      </p>
    </form>
  )
}
