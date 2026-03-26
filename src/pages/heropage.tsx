import { useState } from 'react'
import { ToDoList } from '../components/todolist/ToDoList'
import { Form } from '../components/Form/form'
import type { ToDo } from '../models/todo-item'
import { Helmet } from "react-helmet";

export const HeroPage = () => {
  const [todos, setTodos] = useState<ToDo[]>([

  ])

  const createNewToDo = (text: string) => {
    const newToDo: ToDo = { id: todos.length, text, isDone: false }
    setTodos((prev) => [...prev, newToDo])
  }

  const updateToDo = (item: ToDo) => {
    setTodos((prev) => prev.map((todo) => (todo.id === item.id ? { ...todo, isDone: !todo.isDone } : todo)))
  }

  const deleteToDo = (item: ToDo) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== item.id))
  }

  return (
    <>
        <Helmet>
            <title>To do list</title> 
        </Helmet>
        <Form createNewToDo={createNewToDo} />
        <ToDoList
            todos={todos}
            updateToDo={updateToDo}
            deleteToDo={deleteToDo}
        />
    </>
  )
} 