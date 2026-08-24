import { useCallback, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'todos.v1'

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function useTodos() {
  const [todos, setTodos] = useState(loadTodos)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    } catch {
      // storage full or unavailable — keep working in memory
    }
  }, [todos])

  const addTodo = useCallback((title) => {
    const text = title.trim()
    if (!text) return
    setTodos((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title: text, completed: false, createdAt: Date.now() },
    ])
  }, [])

  const toggleTodo = useCallback((id) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)),
    )
  }, [])

  const editTodo = useCallback((id, title) => {
    const text = title.trim()
    setTodos((prev) =>
      text
        ? prev.map((todo) => (todo.id === id ? { ...todo, title: text } : todo))
        : prev.filter((todo) => todo.id !== id),
    )
  }, [])

  const removeTodo = useCallback((id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }, [])

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((todo) => !todo.completed))
  }, [])

  const toggleAll = useCallback(() => {
    setTodos((prev) => {
      const allDone = prev.every((todo) => todo.completed)
      return prev.map((todo) => ({ ...todo, completed: !allDone }))
    })
  }, [])

  const remaining = useMemo(() => todos.filter((todo) => !todo.completed).length, [todos])

  return {
    todos,
    remaining,
    addTodo,
    toggleTodo,
    editTodo,
    removeTodo,
    clearCompleted,
    toggleAll,
  }
}
