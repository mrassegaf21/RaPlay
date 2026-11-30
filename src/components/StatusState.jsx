export default function StatusState({
  type = "empty",
  title,
  message,
  actionLabel,
  onAction,
}) {
  return (
    <div className={`status-box status-${type}`} role="status">
      {type === "loading" && <div className="spinner" aria-hidden="true" />}
      <h3>{title}</h3>
      {message && <p>{message}</p>}
      {actionLabel && onAction && (
        <button type="button" className="btn-primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}