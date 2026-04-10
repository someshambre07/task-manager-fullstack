import TaskItem from './TaskItem';

const TaskList = ({ tasks, loading, error, onToggle, onDelete, onEdit, onRetry }) => {
  if (loading) {
    return (
      <div className="state-container">
        <div className="skeleton-list">
          {[1,2,3].map(i => <div key={i} className="skeleton-item" />)}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-container error-state">
        <svg className="state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        <p className="state-msg">Failed to load tasks</p>
        <p className="state-sub">{error}</p>
        <button className="btn btn-primary" onClick={onRetry}>Try Again</button>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="state-container empty-state">
        <svg className="state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
        <p className="state-msg">No tasks here</p>
        <p className="state-sub">Add one above to get started.</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
};

export default TaskList;
