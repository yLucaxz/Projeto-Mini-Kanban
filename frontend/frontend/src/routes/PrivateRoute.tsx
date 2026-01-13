import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { isAuthenticated } from '../services/auth'

type Props = {
  children: ReactNode
}

export function PrivateRoute({ children }: Props) {
  return isAuthenticated() ? children : <Navigate to="/login" />
}
