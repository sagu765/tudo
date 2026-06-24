import TodoItem from './TodoItem'

export default function TodoList({ tasks, onToggleComplete, onDelete, onSaveEdit }) {
  if (!tasks.length) {
    return (
      <div className="empty-state">
        <p className="empty-title">No tasks yet</p>
        <p className="empty-copy">Add your first task to stay organized and keep progress visible.</p>
      </div>
    )
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete}
          onSaveEdit={onSaveEdit}
        />
      ))}
    </ul>
  )
}
