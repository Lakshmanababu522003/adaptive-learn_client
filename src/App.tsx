import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Dashboard } from '@pages/Dashboard'
import { BuilderPage } from '@pages/BuilderPage'
import { LoginPage } from '@pages/LoginPage'

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuth = localStorage.getItem('isAuth') === 'true'
  return isAuth ? <>{children}</> : <Navigate to="/login" replace />
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route 
          path="/" 
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/builder/:id" 
          element={
            <PrivateRoute>
              <BuilderPage />
            </PrivateRoute>
          } 
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
