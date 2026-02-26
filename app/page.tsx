"use client"
import { useEffect, useState, type ChangeEventHandler } from 'react'

type TodoType = {
  id: number
  title: string
}

const IndexPage = () => {
  const [todo, setTodo] = useState('')
  const [todos, setTodos] = useState<TodoType[]>([])

  // 🔥 เรียก API ตอนโหลดหน้า
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')
      .then(res => res.json())
      .then(data => setTodos(data))
  }, [])

  const handleTodoFormChanged: ChangeEventHandler<HTMLInputElement> = (event) => {
    setTodo(event.target.value)
  }

  const addTodo = () => {
    const newTodo = {
      id: todos.length + 1,
      title: todo
    }

    setTodos([newTodo, ...todos])
    setTodo('')
  }

  return (
    <>
      <input type="text" onChange={handleTodoFormChanged} value={todo} />
      <button onClick={addTodo}>Add Todo</button>
      <ul>
        {
          todos.map(todo => (
            <li key={todo.id}>{todo.title}</li>
          ))
        }
      </ul>
    </>
  )
}

export default IndexPage