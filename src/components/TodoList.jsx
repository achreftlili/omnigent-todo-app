import TodoItem from './TodoItem'

export default function TodoList({ todos, onToggle, onEdit, onRemove }) {
  if (todos.length === 0) {
    return <p className="empty">Nothing here yet.</p>
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onRemove={onRemove}
        />
      ))}
    </ul>
  )
}
