import { border, muted } from "./styles";

const PREFERENCES = [
  { key: "emailReminders", title: "Deadline Email Reminders", text: "Receive a digest 24 hours before task due dates" },
  { key: "weeklySummary", title: "Weekly Productivity Summary", text: "Show weekly goal completion widget in sidebar" },
];

export default function Preferences({ profile, onToggle }) {
  return (
          <div className="space-y-3">
            <div>
              <h2 className="text-title-lg font-semibold">Application Preferences</h2>
              <p className={`text-body-sm ${muted}`}>Customize task reminders and default workspace behavior</p>
            </div>
            {PREFERENCES.map((p) => (
              <label
                key={p.key}
                className={`flex items-center justify-between gap-3 p-3.5 rounded border ${border} bg-light-surface-container-low dark:bg-dark-surface-container-low cursor-pointer`}
              >
                <span>
                  <span className="block text-title-sm font-semibold">{p.title}</span>
                  <span className={`block text-body-sm ${muted}`}>{p.text}</span>
                </span>
                <input
                  type="checkbox"
                  checked={profile[p.key] ?? true}
                  onChange={(e) => onToggle(p.key, e.target.checked)}
                  className="w-4 h-4 accent-light-primary cursor-pointer"
                />
              </label>
            ))}
          </div>
  );
}
