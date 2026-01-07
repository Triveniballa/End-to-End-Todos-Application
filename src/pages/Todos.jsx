import Navbar from "../components/Navbar"
import Sidebar from "../components/Sidebar"
import TodoList from "../components/TodoList"
import Footer from "../components/Footer"

export default function Todos() {
  return (
    <div className="h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <TodoList />
      </div>
      <Footer />
    </div>
  )
}
