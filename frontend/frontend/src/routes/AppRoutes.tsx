import { Routes, Route, Navigate } from 'react-router-dom'
import { Login } from '../pages/Login'
import { Tasks } from '../pages/Tasks'
import { PrivateRoute } from './PrivateRoute'

export function AppRoutes() {
  return (
    <Routes>
      {/* Página inicial */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Pública */}
      <Route path="/login" element={<Login />} />

      {/* Privada */}
      <Route
        path="/tasks"
        element={
          <PrivateRoute>
            <Tasks />
          </PrivateRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
