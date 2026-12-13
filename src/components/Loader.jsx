export default function Loader({ text = "Loading data..." }) {
  return (
    <div className="state-box">
      <div className="spinner" />
      <p style={{ color: "var(--muted)", marginTop: "0.75rem" }}>{text}</p>
    </div>
  );
}
