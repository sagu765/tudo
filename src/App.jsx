import { useEffect, useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import Stats from './components/Stats'
import './App.css'

const STORAGE_KEY = 'tudo-tasks-v1'

const createTask = (text) => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  text,
  completed: false,
  createdAt: new Date().toISOString(),
})

function App() {
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    const savedTasks = localStorage.getItem(STORAGE_KEY)
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks))
      } catch (error) {
        console.error('Failed to read saved tasks from local storage', error)
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const handleAddTask = (text) => {
    setTasks((current) => [createTask(text), ...current])
  }

  const handleToggleComplete = (taskId) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const handleDeleteTask = (taskId) => {
    setTasks((current) => current.filter((task) => task.id !== taskId))
  }

  const handleSaveEdit = (taskId, text) => {
    setTasks((current) =>
      current.map((task) => (task.id === taskId ? { ...task, text } : task)),
    )
  }

  const total = tasks.length
  const completed = tasks.filter((task) => task.completed).length
  const pending = total - completed

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-copy">
          <p className="eyebrow">Productivity Studio</p>
          <h1>Modern To-Do tracker</h1>
          <p className="subtitle">
            Create, edit, and complete tasks with instant browser persistence and a clean responsive interface.
          </p>
        </div>
        <div className="header-panel">
          <p className="header-chip">Saved in Local Storage</p>
          <p className="header-note">Your list stays available after refresh, without any backend.</p>
        </div>
      </header>

      <main className="content-grid">
        <section className="todo-panel">
          <div className="panel-card">
            <div className="panel-top">
              <div>
                <p className="panel-label">Task workspace</p>
                <h2>Plan your day with clarity</h2>
              </div>
              <p className="panel-copy">
                Add tasks, toggle completion, edit inline, and remove items quickly.
              </p>
            </div>

            <TodoForm onAddTask={handleAddTask} />
            <TodoList
              tasks={tasks}
              onToggleComplete={handleToggleComplete}
              onDelete={handleDeleteTask}
              onSaveEdit={handleSaveEdit}
            />
          </div>
        </section>

        <aside className="stats-panel">
          <Stats total={total} completed={completed} pending={pending} />
        </aside>
      </main>
    </div>
  )
}

export default App;
