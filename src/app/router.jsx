import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Login from "../pages/Login"
import Signup from "../pages/Signup"
import Todos from "../pages/Todos"
import { useAuth } from "../context/AuthContext"

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" />
}

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/todos" element={<ProtectedRoute><Todos /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  )
}
