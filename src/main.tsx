import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'
import { ToDoList } from './pages/ToDoList'
import type { ToDo } from "../src/models/todo-item"
import { Form } from "../src/components/Form/form"


const App = () => {
  const [todos, setTodos] = useState<ToDo[]>([])

  const createNewToDo = (text: string) => {
    const newToDo: ToDo = {
      id: todos.length,
      text: text,
      isDone: false
    }
    setTodos([...todos, newToDo])
  }
  const updateToDo = (toDoItem: ToDo) => {
    const newTodos = todos.map((todo) => {
      if (todo.id === toDoItem.id) {
        todo.isDone = !todo.isDone
      }
      return todo
    })
    setTodos(newTodos)
  }
  const deleteToDo = (toDoItem: ToDo) => {
    const newTodos = todos.filter((todos) => todos.id !== toDoItem.id)
    setTodos(newTodos)
  }
  return (
    <>
      <Form createNewToDo={createNewToDo} />
      <ToDoList todos={todos} updateToDo={updateToDo} deleteToDo={deleteToDo} />
    </>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
