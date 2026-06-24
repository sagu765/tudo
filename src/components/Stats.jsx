export default function Stats({ total, completed, pending }) {
  return (
    <section className="stats-card" aria-label="Task statistics">
      <div className="stats-title-group">
        <p className="stats-label">Task summary</p>
        <h2 className="stats-heading">Stay focused with clear counts</h2>
      </div>
      <div className="stats-grid">
        <div className="stat-item total">
          <p className="stat-label">Total</p>
          <p className="stat-value">{total}</p>
        </div>
        <div className="stat-item completed">
          <p className="stat-label">Completed</p>
          <p className="stat-value">{completed}</p>
        </div>
        <div className="stat-item pending">
          <p className="stat-label">Pending</p>
          <p className="stat-value">{pending}</p>
        </div>
      </div>
    </section>
  )
}
