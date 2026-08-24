import { useMemo, useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import TodoFilters from './components/TodoFilters'
import { useTodos } from './hooks/useTodos'
import './App.css'

export default function App() {
  const {
    todos,
    remaining,
    addTodo,
    toggleTodo,
    editTodo,
    removeTodo,
    clearCompleted,
    toggleAll,
  } = useTodos()
  const [filter, setFilter] = useState('all')

  const visible = useMemo(() => {
    if (filter === 'active') return todos.filter((todo) => !todo.completed)
    if (filter === 'completed') return todos.filter((todo) => todo.completed)
    return todos
  }, [todos, filter])

  const completedCount = todos.length - remaining

  return (
    <main className="app">
      <header className="app-header">
        <h1>Todos</h1>
        <p className="subtitle">
          {remaining} {remaining === 1 ? 'task' : 'tasks'} left
        </p>
      </header>

      <TodoForm onAdd={addTodo} />

      <div className="toolbar">
        <TodoFilters filter={filter} onChange={setFilter} />
        <div className="toolbar-actions">
          <button className="btn ghost" onClick={toggleAll} disabled={todos.length === 0}>
            Toggle all
          </button>
          <button className="btn ghost danger" onClick={clearCompleted} disabled={completedCount === 0}>
            Clear completed
          </button>
        </div>
      </div>

      <TodoList
        todos={visible}
        onToggle={toggleTodo}
        onEdit={editTodo}
        onRemove={removeTodo}
      />

      <footer className="app-footer">Double-click a task to edit it. Saved to your browser.</footer>
    </main>
  )
}
