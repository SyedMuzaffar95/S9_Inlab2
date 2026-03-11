import { useState } from 'react'
import './App.css'
import TodoInput from './components/TodoInput'

function App() {
  const [todos, setTodos] = useState([])

  const handleAddTodo = (task) => {
    setTodos([...todos, { id: Date.now(), task, completed: false }])
    console.log('Task added:', task)
  }

  return (
    <div className="container">
      <h1>Todo Planner</h1>
      <p className="subtitle">Manage your tasks with style and ease.</p>

      <TodoInput onAddTodo={handleAddTodo} />

      <div className="todo-list">
        {todos.map((todo) => (
          <div key={todo.id} className="todo-item">
            <span>{todo.task}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
