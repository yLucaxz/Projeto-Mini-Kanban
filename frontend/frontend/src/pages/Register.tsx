import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import '../styles/Auth.css'

export function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()

    try {
      await api.post('/auth/register', {
        name,
        email,
        password,
      })

      alert('Conta criada com sucesso!')
      navigate('/login')
    } catch {
      alert('Erro ao criar conta')
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Criar conta</h1>

        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Nome"
            value={name}
            onChange={e => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          <button type="submit">Cadastrar</button>
        </form>

        <p>
          Já tem conta?
          <span onClick={() => navigate('/login')}>
            Fazer login
          </span>
        </p>
      </div>
    </div>
  )
}
