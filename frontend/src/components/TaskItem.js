import { useState } from 'react';

const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);
  const [loading, setLoading] = useState(false);
  const [editError, setEditError] = useState('');

  const handleToggle = async () => {
    setLoading(true);
    try { await onToggle(task.id, task.completed); }
    catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleDelete = async () => {
    setLoading(true);
    try { await onDelete(task.id); }
    catch (err) { console.error(err); setLoading(false); }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const trimmed = editValue.trim();
    if (!trimmed) { setEditError('Title cannot be empty.'); return; }
    if (trimmed.length > 200) { setEditError('Max 200 characters.'); return; }
    setLoading(true);
    try {
      await onEdit(task.id, trimmed);
      setEditing(false);
      setEditError('');
    } catch (err) {
      setEditError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEditCancel = () => {
    setEditing(false);
    setEditValue(task.title);
    setEditError('');
  };

  const date = new Date(task.createdAt).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric'
  });

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''} ${loading ? 'loading' : ''}`}>
      <button
        className="checkbox"
        onClick={handleToggle}
        disabled={loading}
        aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {task.completed ? (
          <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
        ) : null}
      </button>

      <div className="task-body">
        {editing ? (
          <form className="edit-form" onSubmit={handleEditSubmit}>
            <input
              className="edit-input"
              value={editValue}
              onChange={e => { setEditValue(e.target.value); setEditError(''); }}
              autoFocus
              maxLength={200}
            />
            {editError && <span className="edit-error">{editError}</span>}
            <div className="edit-actions">
              <button type="submit" className="btn btn-sm btn-primary" disabled={loading}>Save</button>
              <button type="button" className="btn btn-sm btn-ghost" onClick={handleEditCancel}>Cancel</button>
            </div>
          </form>
        ) : (
          <>
            <span className="task-title">{task.title}</span>
            <span className="task-date">{date}</span>
          </>
        )}
      </div>

      {!editing && (
        <div className="task-actions">
          <button className="icon-btn edit-btn" onClick={() => setEditing(true)} disabled={loading} aria-label="Edit task">
            <svg viewBox="0 0 20 20" fill="currentColor"><path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"/></svg>
          </button>
          <button className="icon-btn delete-btn" onClick={handleDelete} disabled={loading} aria-label="Delete task">
            <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd"/></svg>
          </button>
        </div>
      )}
    </li>
  );
};

export default TaskItem;
