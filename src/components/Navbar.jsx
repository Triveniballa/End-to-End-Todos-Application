import { useAuth } from "../context/AuthContext"

export default function Navbar() {
  const { logoutUser } = useAuth()

  return (
    <div className="bg-gray-900 text-white p-4 flex justify-between">
      <h1 className="text-xl">Todos App</h1>
      <button onClick={logoutUser} className="bg-red-500 px-4 py-1 rounded">Logout</button>
    </div>
  )
}
