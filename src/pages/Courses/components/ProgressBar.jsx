// Blue bar showing a percentage

export default function ProgressBar({ value, tall }) {
  return (
    <div className={`cf-bar ${tall ? '!h-2.5' : ''}`}>
      <div className="cf-fill" style={{ width: `${value}%` }} />
    </div>
  );
}
