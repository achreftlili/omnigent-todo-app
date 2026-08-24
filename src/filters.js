export const DEFAULT_FILTER_ID = 'all'

export const FILTERS = [
  { id: DEFAULT_FILTER_ID, label: 'All', predicate: () => true },
  { id: 'active', label: 'Active', predicate: (todo) => !todo.completed },
  { id: 'completed', label: 'Completed', predicate: (todo) => todo.completed },
]

export function resolveFilter(id) {
  return FILTERS.find((filter) => filter.id === id) ?? FILTERS[0]
}
