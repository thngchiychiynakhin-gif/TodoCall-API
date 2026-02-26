"use client"
import { useEffect, useState, type ChangeEventHandler } from "react"

type TodoType = {
  id: number
  title: string
}

export default function IndexPage() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState<TodoType[]>([])

  // 🔥 โหลดข้อมูลจาก API ตอนเปิดหน้า
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
      .then(res => res.json())
      .then(data => setTodos(data))
  }, [])

  const handleChange: ChangeEventHandler<HTMLInputElement> = (e) => {
    setTodo(e.target.value)
  }

  const addTodo = () => {
    if (!todo.trim()) return

    const newTodo = {
      id: todos.length + 1,
      title: todo
    }

    setTodos([newTodo, ...todos])
    setTodo("")
  }

  return (
    <div>
      <h1>Todo App (API)</h1>

      {/* ==== TodoForm ==== */}
      <input
        type="text"
        value={todo}
        onChange={handleChange}
        placeholder="Enter todo..."
      />
      <button onClick={addTodo}>Add Todo</button>

      {/* ==== TodoList ==== */}
      <ul>
        {todos.map(t => (
          <li key={t.id}>{t.title}</li>
        ))}
      </ul>
    </div>
  )
}