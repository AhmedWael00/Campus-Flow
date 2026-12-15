export default function ErrorMessage({
  message = "Something went wrong.",
  onRetry,
}) {
  return (
    <div className="state-box" style={{ borderColor: "var(--danger)" }}>
      <h3 style={{ color: "var(--danger)", marginBottom: "0.5rem" }}>Error</h3>
      <p style={{ color: "var(--muted)", marginBottom: "1rem" }}>{message}</p>
      {onRetry && (
        <button className="btn btn-primary" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}
