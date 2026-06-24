import { useEffect, useState } from 'react'

export default function TodoItem({ task, onToggleComplete, onDelete, onSaveEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(task.text)
  const [error, setError] = useState('')

  useEffect(() => {
    setEditText(task.text)
  }, [task.text])

  const handleSave = () => {
    const value = editText.trim()

    if (!value) {
      setError('Task cannot be empty.')
      return
    }

    if (value !== task.text) {
      onSaveEdit(task.id, value)
    }

    setIsEditing(false)
    setError('')
  }

  return (
    <li className={`todo-item ${task.completed ? 'completed' : ''}`}>
      <button
        type="button"
        className="check-button"
        onClick={() => onToggleComplete(task.id)}
        aria-label={task.completed ? 'Mark task as pending' : 'Mark task as completed'}
      >
        <span className="check-icon">{task.completed ? '✓' : ''}</span>
      </button>

      <div className="todo-body">
        {isEditing ? (
          <input
            className="edit-input"
            type="text"
            value={editText}
            onChange={(event) => {
              setEditText(event.target.value)
              setError('')
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                handleSave()
              }
            }}
            autoFocus
          />
        ) : (
          <p className="todo-text">{task.text}</p>
        )}
      </div>

      <div className="todo-actions">
        {isEditing ? (
          <>
            <button type="button" className="action-button save" onClick={handleSave}>
              Save
            </button>
            <button
              type="button"
              className="action-button cancel"
              onClick={() => {
                setIsEditing(false)
                setEditText(task.text)
                setError('')
              }}
            >
              Cancel
            </button>
          </>
        ) : (
          <button type="button" className="action-button edit" onClick={() => setIsEditing(true)}>
            Edit
          </button>
        )}
        <button type="button" className="action-button delete" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>

      {error && <p className="item-error">{error}</p>}
    </li>
  )
}
