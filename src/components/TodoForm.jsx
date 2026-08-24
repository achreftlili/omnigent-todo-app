import { useState } from 'react'

export default function TodoForm({ onAdd }) {
  const [value, setValue] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    onAdd(value)
    setValue('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        className="todo-input"
        placeholder="What needs to be done?"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        autoFocus
      />
      <button className="btn primary" type="submit" disabled={!value.trim()}>
        Add
      </button>
    </form>
  )
}
