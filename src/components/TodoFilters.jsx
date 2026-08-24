import { FILTERS } from '../filters'

export default function TodoFilters({ filter, onChange, todos }) {
  return (
    <div className="filters" role="group" aria-label="Filter todos">
      {FILTERS.map(({ id, label, predicate }) => {
        const count = todos.filter(predicate).length
        const isActive = filter === id
        return (
          <button
            key={id}
            className={`btn ghost${isActive ? ' active' : ''}`}
            aria-pressed={isActive}
            onClick={() => onChange(id)}
          >
            {label}
            <span className="badge">{count}</span>
          </button>
        )
      })}
    </div>
  )
}
