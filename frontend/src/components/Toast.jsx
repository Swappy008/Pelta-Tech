import { useEffect, useState } from "react";

// Single toast item
function ToastItem({ toast, onRemove }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(() => onRemove(toast.id), 350);
    }, 2800);
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  const icons = {
    success: "✓",
    error: "✕",
    info: "i",
    warning: "!",
  };

  return (
    <div className={`toast toast--${toast.type} ${exiting ? "toast--exit" : "toast--enter"}`}>
      <span className="toast__icon">{icons[toast.type] || "i"}</span>
      <span className="toast__msg">{toast.message}</span>
      <button className="toast__close" onClick={() => { setExiting(true); setTimeout(() => onRemove(toast.id), 350); }}>✕</button>
    </div>
  );
}

// Container rendered at app root
export default function ToastContainer({ toasts, onRemove }) {
  return (
    <div className="toast-container">
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onRemove={onRemove} />
      ))}
    </div>
  );
}
