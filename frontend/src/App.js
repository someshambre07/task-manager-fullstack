import { useTasks } from './hooks/useTasks';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import './App.css';

function App() {
  const {
    tasks, loading, error, filter, setFilter,
    addTask, toggleTask, editTask, removeTask, reload
  } = useTasks();

  const allTasks = tasks;
  // For stats we need all tasks regardless of filter — use a separate count approach
  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="app">
      <div className="app-container">
        <header className="app-header">
          <div className="header-top">
            <div className="logo">
              <svg viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="currentColor" fillOpacity="0.12"/>
                <path d="M8 16.5l5 5 11-10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h1 className="app-title">TaskFlow</h1>
          </div>
          <p className="app-subtitle">Stay organized, stay focused.</p>
        </header>

        <main className="app-main">
          <TaskForm onAdd={addTask} />

          <FilterBar
            filter={filter}
            onChange={setFilter}
            total={allTasks.length}
            completed={completedCount}
          />

          <TaskList
            tasks={tasks}
            loading={loading}
            error={error}
            onToggle={toggleTask}
            onDelete={removeTask}
            onEdit={editTask}
            onRetry={reload}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
