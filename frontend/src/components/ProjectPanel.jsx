import { useState } from "react";

export default function ProjectPanel({ projects, selectedId, onSelect, onAdd, onEdit, onDelete, loading, error }) {
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim()) { setFormError("Project name cannot be empty."); return; }
    setFormError(""); setSubmitting(true);
    await onAdd(name.trim());
    setName(""); setSubmitting(false);
  };

  const handleEditSave = async (id) => {
    if (!editName.trim()) return;
    await onEdit(id, editName.trim());
    setEditingId(null);
  };

  const handleDeleteConfirm = async (id) => {
    await onDelete(id);
    setConfirmDeleteId(null);
  };

  return (
    <aside className="project-panel">
      <div className="panel-header">
        <span className="panel-header__icon">◈</span>
        <h2 className="panel-header__title">Projects</h2>
        <span className="panel-header__count">{projects.length}</span>
      </div>

      <form onSubmit={handleAdd} className="add-form">
        <div className="add-form__row">
          <input
            className="add-form__input"
            type="text"
            placeholder="New project..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={submitting}
          />
          <button className="add-form__btn" type="submit" disabled={submitting}>
            {submitting ? "…" : "+"}
          </button>
        </div>
        {formError && <p className="field-error">{formError}</p>}
        {error && <p className="field-error">{error}</p>}
      </form>

      {loading ? (
        <div className="loading-rows">
          {[1,2,3].map(i => <div key={i} className="skeleton-row" style={{animationDelay:`${i*0.1}s`}}/>)}
        </div>
      ) : projects.length === 0 ? (
        <div className="empty-hint">
          <span>No projects yet</span>
          <small>Create one above to get started</small>
        </div>
      ) : (
        <ul className="project-list">
          {projects.map((p) => (
            <li key={p.id} className={`project-item ${p.id === selectedId ? "project-item--active" : ""}`}>
              {editingId === p.id ? (
                <div className="project-item__edit">
                  <input
                    className="add-form__input"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") handleEditSave(p.id); if (e.key === "Escape") setEditingId(null); }}
                    autoFocus
                  />
                  <button className="icon-btn icon-btn--save" onClick={() => handleEditSave(p.id)} title="Save">✓</button>
                  <button className="icon-btn icon-btn--cancel" onClick={() => setEditingId(null)} title="Cancel">✕</button>
                </div>
              ) : confirmDeleteId === p.id ? (
                <div className="project-item__confirm">
                  <span className="confirm-text">Delete "{p.name}"?</span>
                  <button className="icon-btn icon-btn--danger" onClick={() => handleDeleteConfirm(p.id)}>Yes</button>
                  <button className="icon-btn icon-btn--cancel" onClick={() => setConfirmDeleteId(null)}>No</button>
                </div>
              ) : (
                <>
                  <button className="project-item__name" onClick={() => onSelect(p.id)}>
                    <span className="project-item__dot" />
                    <span className="project-item__label">{p.name}</span>
                  </button>
                  <div className="project-item__actions">
                    <button className="icon-btn icon-btn--edit" title="Edit" onClick={() => { setEditingId(p.id); setEditName(p.name); }}>✎</button>
                    <button className="icon-btn icon-btn--danger" title="Delete" onClick={() => setConfirmDeleteId(p.id)}>⌫</button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
