import { muted, anim } from "./styles";

export default function ThemeSelector({ theme, onSelect }) {
  return (
          <div className="space-y-4">
            <div>
              <h2 className="text-title-lg font-semibold">Appearance</h2>
              <p className={`text-body-sm ${muted}`}>Select Light or Dark theme for Campus Flow</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ThemeCard mode="light" active={theme === "light"} onSelect={() => onSelect("light")} />
              <ThemeCard mode="dark" active={theme === "dark"} onSelect={() => onSelect("dark")} />
            </div>
          </div>
  );
}

// الكلاسات مكتوبة كاملة علشان Tailwind يقدر يقراها
const THEMES = {
  light: {
    title: "Light Theme",
    box: "bg-light-background",
    preview: "bg-light-surface border-light-outline-variant",
    accent: "bg-light-primary",
    line: "bg-light-surface-container",
    text: "text-light-on-surface",
    badge: "text-light-primary",
  },
  dark: {
    title: "Dark Theme",
    box: "bg-dark-background",
    preview: "bg-dark-surface border-dark-outline-variant",
    accent: "bg-dark-primary",
    line: "bg-dark-surface-container",
    text: "text-dark-on-surface",
    badge: "text-dark-primary",
  },
};

function ThemeCard({ mode, active, onSelect }) {
  const t = THEMES[mode];
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={`${anim} hover:shadow-md text-left rounded-md border-2 p-4 space-y-3 ${t.box} ${active ? "border-light-primary" : "border-light-outline-variant dark:border-dark-outline-variant"}`}
    >
      <div className={`rounded border p-3 space-y-2 ${t.preview}`}>
        <div className={`h-2.5 w-16 rounded-full ${t.accent}`} />
        <div className={`h-2 w-full rounded-full ${t.line}`} />
        <div className={`h-2 w-3/4 rounded-full ${t.line}`} />
      </div>
      <div className="flex items-center justify-between">
        <span className={`text-title-sm font-semibold ${t.text}`}>{t.title}</span>
        {active && <span className={`text-label-md font-medium ${t.badge}`}>Active</span>}
      </div>
    </button>
  );
}
