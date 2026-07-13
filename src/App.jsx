import { useState } from 'react'
import { useTasks } from './hooks/useTasks'
import './App.css'

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
]

function App() {
  const { tasks, addTask, toggleTask, deleteTask, activeCount } = useTasks()
  const [filter, setFilter] = useState('all')
  const [inputValue, setInputValue] = useState('')

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  function handleSubmit(event) {
    event.preventDefault()
    if (addTask(inputValue)) {
      setInputValue('')
    }
  }

  const remainingLabel =
    activeCount === 1 ? '1 task remaining' : `${activeCount} tasks remaining`

  return (
    <main className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
        <p className="app-subtitle">Stay organized and get things done</p>
      </header>

      <section className="task-panel" aria-labelledby="task-form-heading">
        <h2 id="task-form-heading" className="visually-hidden">
          Add a new task
        </h2>

        <form className="task-form" onSubmit={handleSubmit}>
          <label htmlFor="new-task" className="task-form-label">
            New task
          </label>
          <div className="task-form-row">
            <input
              id="new-task"
              type="text"
              className="task-input"
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              placeholder="What needs to be done?"
              autoComplete="off"
            />
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!inputValue.trim()}
            >
              Add task
            </button>
          </div>
        </form>

        <div className="task-toolbar">
          <p className="task-count" aria-live="polite">
            {remainingLabel}
          </p>

          <div
            className="task-filters"
            role="group"
            aria-label="Filter tasks"
          >
            {FILTERS.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                className={`btn btn-filter${filter === value ? ' btn-filter--active' : ''}`}
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {filteredTasks.length > 0 ? (
          <ul className="task-list" aria-label="Tasks">
            {filteredTasks.map((task) => (
              <li key={task.id} className="task-item">
                <label className="task-checkbox-label">
                  <input
                    type="checkbox"
                    className="task-checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />
                  <span
                    className={`task-text${task.completed ? ' task-text--completed' : ''}`}
                  >
                    {task.text}
                  </span>
                </label>
                <button
                  type="button"
                  className="btn btn-delete"
                  aria-label={`Delete task: ${task.text}`}
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="task-empty" role="status">
            {tasks.length === 0
              ? 'No tasks yet. Add one above to get started.'
              : `No ${filter} tasks.`}
          </p>
        )}
      </section>
    </main>
  )
}

export default App
