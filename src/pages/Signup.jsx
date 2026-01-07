import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"

export default function Signup() {
  const { signupUser } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleSignup = async () => {
    await signupUser(email, password)
    navigate("/todos")
  }

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-3">
      <input className="border p-2" placeholder="Email" onChange={e=>setEmail(e.target.value)} />
      <input className="border p-2" type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />
      <button onClick={handleSignup} className="bg-green-500 text-white px-6 py-2">Signup</button>
    </div>
  )
}
