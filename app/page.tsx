"use client"
import { useState, useEffect, type ChangeEventHandler } from "react"

interface TodoFormProps {
  addTodo: (todo: string) => void
}

const TodoForm = ({ addTodo }: TodoFormProps) => {
  const [todo, setTodo] = useState("")

  const handleAddFormChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    setTodo(event.target.value)
  }

  const handleAddTodo = () => {
    if (!todo.trim()) return
    addTodo(todo)
    setTodo("")
  }

  return (
    <>
      <input
        type="text"
        className="border rounded-xl px-2"
        onChange={handleAddFormChange}
        value={todo}
      />
      <button onClick={handleAddTodo}>Add</button>
    </>
  )
}

interface Todo {
  id: number
  content: string
}

interface TodosProps {
  todos: Todo[]
}

const TodoList = ({ todos }: TodosProps) => {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>{todo.content}</li>
      ))}
    </ul>
  )
}

interface DataItem {
  id: number
}

const useFetch = <T extends DataItem>(url: string) => {
  const [data, setData] = useState<T[]>([])

  useEffect(() => {
    const fetchData = async () => {
      const result = await fetch(url)
      const json = await result.json()
      setData(json)
    }
    fetchData()
  }, [url])

  return data
}

interface ApiTodo {
  id: number
  title: string
}

const useApiTodos = () => {
  const url = "https://jsonplaceholder.typicode.com/todos"
  return useFetch<ApiTodo>(url)
}

const IndexPage = () => {
  const [isCheck, setIsCheck] = useState(false)

  const apiTodos = useApiTodos()

  const [todos, setTodos] = useState<Todo[]>([])

  useEffect(() => {
    if (apiTodos.length > 0) {
      setTodos(
        apiTodos.map(todo => ({
          id: todo.id,
          content: todo.title
        }))
      )
    }
  }, [apiTodos])

  const addTodo = (todo: string) => {
    setTodos([{ id: todos.length + 1, content: todo }, ...todos])
  }

  const handleIsCheck: ChangeEventHandler<HTMLInputElement> = (event) => {
    setIsCheck(event.target.checked)
  }

  return (
    <>
      <h1>Todo App (API)</h1>

    
      <input type="checkbox" onChange={handleIsCheck} />
      {isCheck && <div>Checked</div>}

      
      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} />
    </>
  )
}

export default IndexPage