import { useEffect, useMemo, useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import TodoFilters from './components/TodoFilters'
import { useTodos } from './hooks/useTodos'
import { DEFAULT_FILTER_ID, resolveFilter } from './filters'
import './App.css'

const FILTER_STORAGE_KEY = 'todos.filter.v1'

function loadFilterId() {
  try {
    const stored = localStorage.getItem(FILTER_STORAGE_KEY)
    return resolveFilter(stored).id
  } catch {
    return DEFAULT_FILTER_ID
  }
}

function matchesSearch(todo, query) {
  return !query || todo.title.toLowerCase().includes(query)
}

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
  const [filterId, setFilterId] = useState(loadFilterId)
  const [search, setSearch] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(FILTER_STORAGE_KEY, filterId)
    } catch {
      // storage unavailable — keep the filter in memory
    }
  }, [filterId])

  const activeFilter = resolveFilter(filterId)

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase()
    return todos.filter(
      (todo) => activeFilter.predicate(todo) && matchesSearch(todo, query),
    )
  }, [todos, activeFilter, search])

  const completedCount = todos.length - remaining
  const filterActive = filterId !== DEFAULT_FILTER_ID

  function clearAllFilters() {
    setFilterId(DEFAULT_FILTER_ID)
    setSearch('')
  }

  return (
    <main className="app">
      <header className="app-header">
        <h1>Todos</h1>
        <p className="subtitle">
          {remaining} {remaining === 1 ? 'task' : 'tasks'} left
        </p>
      </header>

      <TodoForm onAdd={addTodo} />

      <div className="search-row">
        <input
          className="todo-input search-input"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search todos…"
          aria-label="Search todos"
        />
      </div>

      <div className="toolbar">
        <TodoFilters filter={filterId} onChange={setFilterId} todos={todos} />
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
        total={todos.length}
        search={search}
        filterActive={filterActive}
        onClearSearch={() => setSearch('')}
        onShowAll={clearAllFilters}
        onToggle={toggleTodo}
        onEdit={editTodo}
        onRemove={removeTodo}
      />

      <footer className="app-footer">Double-click a task to edit it. Saved to your browser.</footer>
    </main>
  )
}
