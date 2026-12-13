export default function EmptyState({
  title = "No items found",
  message,
  actionLabel,
  onAction,
}) {
  return (
    <div className="state-box">
      <h3 style={{ marginBottom: "0.4rem" }}>{title}</h3>
      {message && (
        <p style={{ color: "var(--muted)", marginBottom: "1rem" }}>{message}</p>
      )}
      {actionLabel && onAction && (
        <button className="btn btn-primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

