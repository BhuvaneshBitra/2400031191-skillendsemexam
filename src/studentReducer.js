export const initialStudents = [
  { id: 1, name: 'ayaz', present: false },
  { id: 2, name: 'kishore', present: true },
  { id: 3, name: 'ramu', present: false },
]

function studentReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const next = {
        id: Date.now(),
        name: action.name,
        present: false,
      }
      return [next, ...state]
    }
    case 'REMOVE':
      return state.filter((s) => s.id !== action.id)
    case 'TOGGLE':
      return state.map((s) => (s.id === action.id ? { ...s, present: !s.present } : s))
    case 'MARK_PRESENT':
      return state.map((s) => (s.id === action.id ? { ...s, present: true } : s))
    case 'MARK_ABSENT':
      return state.map((s) => (s.id === action.id ? { ...s, present: false } : s))
    case 'MARK_ALL_PRESENT':
      return state.map((s) => ({ ...s, present: true }))
    case 'RESET':
      return initialStudents.slice()
    default:
      return state
  }
}

export default studentReducer
