import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"

export default function Login() {
  const { loginUser } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleSubmit = async () => {
    await loginUser(email, password)
    navigate("/todos")
  }

  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <input className="border p-2 m-2" placeholder="Email" onChange={e=>setEmail(e.target.value)} />
      <input className="border p-2 m-2" placeholder="Password" type="password" onChange={e=>setPassword(e.target.value)} />
      <button className="bg-blue-500 text-white px-4 py-2" onClick={handleSubmit}>Login</button>
    </div>
  )
}
