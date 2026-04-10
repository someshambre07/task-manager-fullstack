const FILTERS = [
  { value: '', label: 'All' },
  { value: 'incomplete', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

const FilterBar = ({ filter, onChange, total, completed }) => {
  const active = total - completed;

  return (
    <div className="filter-bar">
      <div className="filter-tabs">
        {FILTERS.map(f => (
          <button
            key={f.value}
            className={`filter-tab ${filter === f.value ? 'active' : ''}`}
            onClick={() => onChange(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="task-stats">
        <span className="stat"><strong>{active}</strong> active</span>
        <span className="stat-sep">·</span>
        <span className="stat"><strong>{completed}</strong> done</span>
      </div>
    </div>
  );
};

export default FilterBar;
