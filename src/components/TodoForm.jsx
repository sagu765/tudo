import { useState } from 'react'

export default function TodoForm({ onAddTask }) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const value = text.trim()

    if (!value) {
      setError('Please enter a task before adding.')
      return
    }

    onAddTask(value)
    setText('')
    setError('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="task-input" className="sr-only">
        Add a new task
      </label>
      <div className="input-row">
        <input
          id="task-input"
          type="text"
          value={text}
          onChange={(event) => {
            setText(event.target.value)
            setError('')
          }}
          placeholder="Add a new task"
          aria-label="Add a new task"
        />
        <button type="submit" className="primary-button">
          Add Task
        </button>
      </div>
      {error && <p className="form-error">{error}</p>}
    </form>
  )
}
