import { useState } from 'react';

const TaskForm = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError('Task title cannot be empty.');
      return;
    }
    if (trimmed.length > 200) {
      setError('Title must be under 200 characters.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await onAdd(trimmed);
      setTitle('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <input
          type="text"
          className="task-input"
          placeholder="What needs to be done?"
          value={title}
          onChange={e => { setTitle(e.target.value); setError(''); }}
          disabled={submitting}
          maxLength={200}
          aria-label="New task title"
        />
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? <span className="spinner" /> : '+ Add Task'}
        </button>
      </div>
      {error && <p className="form-error">{error}</p>}
    </form>
  );
};

export default TaskForm;
