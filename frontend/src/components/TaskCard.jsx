import { useState } from "react";

const STATUS_OPTIONS = ["todo", "in-progress", "done"];

const STATUS_META = {
  todo:          { color: "#f59e0b", bg: "rgba(245,158,11,0.12)",  label: "To Do",       icon: "○" },
  "in-progress": { color: "#38bdf8", bg: "rgba(56,189,248,0.12)",  label: "In Progress", icon: "◑" },
  done:          { color: "#34d399", bg: "rgba(52,211,153,0.12)",  label: "Done",         icon: "●" },
};

export default function TaskCard({ task, onStatusChange, onDelete }) {
  const [showConfirm, setShowConfirm] = useState(false);
  const meta = STATUS_META[task.status];

  return (
    <>
      {/* ── Confirmation Popup Overlay ── */}
      {showConfirm && (
        <div className="confirm-overlay">
          <div className="confirm-box">
            <div className="confirm-box__icon">⚠</div>
            <h3 className="confirm-box__title">Delete Task?</h3>
            <p className="confirm-box__msg">"{task.title}"<br/>This action cannot be undone.</p>
            <div className="confirm-box__actions">
              <button
                className="confirm-box__btn confirm-box__btn--cancel"
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>
              <button
                className="confirm-box__btn confirm-box__btn--delete"
                onClick={() => { setShowConfirm(false); onDelete(task.id); }}
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Task Card ── */}
      <div className="task-card" style={{ "--accent-color": meta.color, "--accent-bg": meta.bg }}>
        <div className="task-card__top">
          <span className="task-card__status-icon">{meta.icon}</span>
          <span className="task-card__title">{task.title}</span>
          <button
            className="task-card__delete"
            onClick={() => setShowConfirm(true)}
            title="Delete task"
          >
            ✕
          </button>
        </div>
        <div className="task-card__bottom">
          <span className="task-card__badge">{meta.label}</span>
          <select
            className="task-card__select"
            value={task.status}
            onChange={(e) => onStatusChange(task.id, e.target.value)}
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>{STATUS_META[s].label}</option>
            ))}
          </select>
        </div>
      </div>
    </>
  );
}