import { useReducer, useState } from 'react'
import './App.css'
import studentReducer, { initialStudents } from './studentReducer'

function App() {
  const [students, dispatch] = useReducer(studentReducer, initialStudents)
  const [name, setName] = useState('')

  const presentCount = students.filter((s) => s.present).length

  function handleAdd(e) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    dispatch({ type: 'ADD', name: trimmed })
    setName('')
  }

  function exportCSV() {
    const headers = ['Id', 'Name', 'Status']
    const rows = students.map((s) => [s.id, s.name, s.present ? 'Present' : 'Absent'])
    const csv = [headers, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'attendance.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  function printSheet() {
    window.print()
  }

  return (
    <div id="app-root">
      <header>
        <h1>Attendance Sheet</h1>
        <p>
          Present: <strong>{presentCount}</strong> / {students.length}
        </p>
      </header>

      <section className="controls">
        <form onSubmit={handleAdd} className="add-form">
          <input
            placeholder="New student name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button type="submit">Add</button>
        </form>
        <div className="bulk-actions">
          <button onClick={() => dispatch({ type: 'MARK_ALL_PRESENT' })}>
            Mark all present
          </button>
          <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
          <button onClick={exportCSV}>Export CSV</button>
          <button onClick={printSheet}>Print</button>
        </div>
      </section>

      <table className="attendance-table" border="0" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, idx) => (
            <tr key={s.id} className={s.present ? 'present' : 'absent'}>
              <td>{idx + 1}</td>
              <td>{s.name}</td>
              <td>{s.present ? 'Present' : 'Absent'}</td>
              <td>
                <button onClick={() => dispatch({ type: 'MARK_PRESENT', id: s.id })}>Present</button>
                <button onClick={() => dispatch({ type: 'MARK_ABSENT', id: s.id })}>Absent</button>
                <button onClick={() => dispatch({ type: 'TOGGLE', id: s.id })}>Toggle</button>
                <button className="remove" onClick={() => dispatch({ type: 'REMOVE', id: s.id })}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App
