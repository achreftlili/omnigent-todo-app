import { useEffect, useRef, useState } from 'react'

export default function TodoItem({ todo, onToggle, onEdit, onRemove }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.title)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isEditing) inputRef.current?.select()
  }, [isEditing])

  function startEditing() {
    setDraft(todo.title)
    setIsEditing(true)
  }

  function commit() {
    setIsEditing(false)
    if (draft.trim() !== todo.title) onEdit(todo.id, draft)
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') commit()
    if (event.key === 'Escape') {
      setDraft(todo.title)
      setIsEditing(false)
    }
  }

  return (
    <li className={`todo-item${todo.completed ? ' completed' : ''}`}>
      <input
        className="toggle"
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={`Mark "${todo.title}" as ${todo.completed ? 'active' : 'done'}`}
      />

      {isEditing ? (
        <input
          ref={inputRef}
          className="edit-input"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={commit}
          onKeyDown={handleKeyDown}
        />
      ) : (
        <span className="title" onDoubleClick={startEditing} title="Double-click to edit">
          {todo.title}
        </span>
      )}

      <button className="btn ghost danger" onClick={() => onRemove(todo.id)} aria-label="Delete">
        ×
      </button>
    </li>
  )
}
