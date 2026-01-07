import { createContext, useContext, useEffect, useState } from "react"
import { auth } from "../config/firebase"
import { onAuthStateChanged } from "firebase/auth"
import { loginUser, signupUser, logoutUser } from "../services/auth.service"

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, setUser)
    return () => unsub()
  }, [])

  const value = { user, loginUser, signupUser, logoutUser }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
