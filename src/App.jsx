import { useEffect, useMemo, useState } from 'react'
import './App.css'

const STORAGE_KEY = 'todo_list.todos.v1'

function uid() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16)
}

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return []
      const parsed = JSON.parse(raw)
      if (!Array.isArray(parsed)) return []
      return parsed
        .filter((t) => t && typeof t === 'object')
        .map((t) => ({
          id: String(t.id ?? uid()),
          text: String(t.text ?? '').trim(),
          completed: Boolean(t.completed),
          createdAt: typeof t.createdAt === 'number' ? t.createdAt : Date.now(),
        }))
        .filter((t) => t.text.length > 0)
    } catch {
      return []
    }
  })

  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    } catch {
      // ignore
    }
  }, [todos])

  const stats = useMemo(() => {
    const total = todos.length
    const completed = todos.reduce((acc, t) => acc + (t.completed ? 1 : 0), 0)
    const active = total - completed
    return { total, active, completed }
  }, [todos])

  const visibleTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed)
    if (filter === 'completed') return todos.filter((t) => t.completed)
    return todos
  }, [todos, filter])

  function addTodo(e) {
    e?.preventDefault?.()
    const trimmed = text.trim()
    if (!trimmed) return

    setTodos((prev) => [
      { id: uid(), text: trimmed, completed: false, createdAt: Date.now() },
      ...prev,
    ])
    setText('')
  }

  function toggleTodo(id) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <div className="todoApp">
      <header className="todoHeader">
        <div className="badge">✨ Creative Todo</div>
        <h1>Stay on track</h1>
        <p className="todoSub">
          Add tasks, tick to complete, and filter your day. Your list is saved automatically.
        </p>
      </header>

      <form className="todoComposer" onSubmit={addTodo}>
        <input
          className="todoInput"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="e.g. Finish React assignment"
          aria-label="New todo"
        />
        <button className="todoAdd" type="submit" disabled={text.trim().length === 0}>
          Add
        </button>
      </form>

      <section className="todoStats" aria-label="Todo stats">
        <div className="stat">Total: {stats.total}</div>
        <div className="stat">Active: {stats.active}</div>
        <div className="stat">Completed: {stats.completed}</div>
      </section>

      <nav className="todoFilters" aria-label="Todo filters">
        <button type="button" className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>
          All
        </button>
        <button
          type="button"
          className={filter === 'active' ? 'active' : ''}
          onClick={() => setFilter('active')}
        >
          Active
        </button>
        <button
          type="button"
          className={filter === 'completed' ? 'active' : ''}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </nav>

      <section className="todoList" aria-label="Todo list">
        {visibleTodos.length === 0 ? (
          <div className="empty">
            No todos here. Add something new—your future self will thank you!
          </div>
        ) : (
          <ul>
            {visibleTodos.map((t) => (
              <li key={t.id} className={t.completed ? 'done' : ''}>
                <label className="todoRow">
                  <input
                    type="checkbox"
                    checked={t.completed}
                    onChange={() => toggleTodo(t.id)}
                    aria-label={`Mark ${t.text} as completed`}
                  />
                  <span className="todoText">{t.text}</span>
                </label>
                <button
                  type="button"
                  className="todoDelete"
                  onClick={() => deleteTodo(t.id)}
                  aria-label={`Delete ${t.text}`}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <footer className="todoFooter">
        <span className="pulse">•</span> Tip: press Enter to add quickly.
      </footer>
    </div>
  )
}

export default App

