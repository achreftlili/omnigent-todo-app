const FILTERS = ['all', 'active', 'completed']

export default function TodoFilters({ filter, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Filter todos">
      {FILTERS.map((name) => (
        <button
          key={name}
          className={`btn ghost${filter === name ? ' active' : ''}`}
          onClick={() => onChange(name)}
        >
          {name[0].toUpperCase() + name.slice(1)}
        </button>
      ))}
    </div>
  )
}
