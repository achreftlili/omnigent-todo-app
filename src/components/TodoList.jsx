import TodoItem from './TodoItem'

export default function TodoList({
  todos,
  total,
  search,
  filterActive,
  onClearSearch,
  onShowAll,
  onToggle,
  onEdit,
  onRemove,
}) {
  if (todos.length === 0) {
    const nothingAtAll = total === 0
    return (
      <div className="empty">
        <p>{nothingAtAll ? 'Nothing here yet.' : 'No todos match the current filter or search.'}</p>
        {!nothingAtAll && (
          <div className="empty-actions">
            {search.trim() !== '' && (
              <button className="btn ghost" onClick={onClearSearch}>
                Clear search
              </button>
            )}
            {filterActive && (
              <button className="btn ghost" onClick={onShowAll}>
                Show all
              </button>
            )}
          </div>
        )}
      </div>
    )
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
