import { useState } from "react";
import TaskCard from "./TaskCard";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "todo", label: "To Do" },
  { key: "in-progress", label: "In Progress" },
  { key: "done", label: "Done" },
];

export default function TaskPanel({ projectName, tasks, loading, error, onAdd, onStatusChange, onDelete, statusFilter, onFilterChange }) {
  const [title, setTitle] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const counts = {
    all: tasks.length,
    todo: tasks.filter(t => t.status === "todo").length,
    "in-progress": tasks.filter(t => t.status === "in-progress").length,
    done: tasks.filter(t => t.status === "done").length,
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) { setFormError("Task title cannot be empty."); return; }
    setFormError(""); setSubmitting(true);
    await onAdd(title.trim());
    setTitle(""); setSubmitting(false);
  };

  return (
    <section className="task-panel">
      <div className="task-panel__header">
        <div className="task-panel__title-row">
          <h2 className="task-panel__title">
            <span className="task-panel__icon">◇</span>
            {projectName}
          </h2>
          <span className="task-panel__total">{tasks.length} task{tasks.length !== 1 ? "s" : ""}</span>
        </div>

        <form onSubmit={handleSubmit} className="add-form add-form--task">
          <div className="add-form__row">
            <input
              className="add-form__input"
              type="text"
              placeholder="Add a new task..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={submitting}
            />
            <button className="add-form__btn add-form__btn--primary" type="submit" disabled={submitting}>
              {submitting ? "…" : "Add Task"}
            </button>
          </div>
          {formError && <p className="field-error">{formError}</p>}
          {error && <p className="field-error">{error}</p>}
        </form>

        <div className="filter-bar">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              className={`filter-pill ${statusFilter === f.key ? "filter-pill--active" : ""}`}
              onClick={() => onFilterChange(f.key)}
            >
              {f.label}
              <span className="filter-pill__count">{counts[f.key]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="task-panel__body">
        {loading ? (
          <div className="loading-rows">
            {[1,2,3].map(i => <div key={i} className="skeleton-row skeleton-row--tall" style={{animationDelay:`${i*0.1}s`}}/>)}
          </div>
        ) : tasks.length === 0 ? (
          <div className="task-empty">
            <div className="task-empty__icon">◎</div>
            <p>No tasks here yet</p>
            <small>Add your first task above</small>
          </div>
        ) : (
          <div className="task-grid">
            {tasks.map((t) => (
              <TaskCard key={t.id} task={t} onStatusChange={onStatusChange} onDelete={onDelete} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
