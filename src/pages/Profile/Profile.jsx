import { useState, useEffect, useRef } from "react";
import api from "../../api/axios";
import { useAppContext } from "../../context/AppContext";
import Loader from "../../components/Loader";
import ErrorMessage from "../../components/ErrorMessage";
import EmptyState from "../../components/EmptyState";

const YEARS = ["1st", "2nd", "3rd", "4th"];
const FIELDS = [
  { name: "name", label: "Full Name", type: "text" },
  { name: "email", label: "Email Address", type: "email" },
  { name: "major", label: "Major", type: "text" },
];
const PREFERENCES = [
  { key: "emailReminders", title: "Deadline Email Reminders", text: "Receive a digest 24 hours before task due dates" },
  { key: "weeklySummary", title: "Weekly Productivity Summary", text: "Show weekly goal completion widget in sidebar" },
];

const card = "bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-md shadow-sm";
const border = "border-light-outline-variant dark:border-dark-outline-variant";
const muted = "text-light-on-surface-variant dark:text-dark-on-surface-variant";
const input = `w-full px-3 py-2 rounded border ${border} bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary`;

// حركة الأزرار وشكل الماوس
const anim = "cursor-pointer transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 motion-reduce:transform-none";

// بيحول "4th Year" أو "4th Yr" لنفس الصيغة
const toShortYear = (year = "") => year.replace("Year", "Yr");

export default function Profile() {
  const { profile, updateProfile, setThemeMode } = useAppContext();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });
  const nameRef = useRef(null);

  // تحميل البيانات وملء الفورم
  useEffect(() => {
    api
      .get("/profile")
      .then(({ data }) => {
        if (data?.name) {
          setForm({ name: data.name, email: data.email || "", major: data.major || "", year: toShortYear(data.year) });
        }
      })
      .catch(() => setError("Failed to load your profile. Make sure json-server is running."))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setStatus({ type: "", text: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { ...form, name: form.name.trim(), email: form.email.trim(), major: form.major.trim() };
    if (!data.name || !data.email || !data.major) {
      setStatus({ type: "error", text: "Please fill in all fields." });
      return;
    }
    setSaving(true);
    try {
      await updateProfile({ ...profile, ...data });
      setForm(data);
      setStatus({ type: "success", text: "Changes saved successfully." });
    } catch {
      setStatus({ type: "error", text: "Could not save changes. Try again." });
    } finally {
      setSaving(false);
    }
  };

  const save = async (action) => {
    try {
      await action();
    } catch {
      setStatus({ type: "error", text: "Could not save changes. Try again." });
    }
  };

  if (loading) return <Loader text="Loading profile..." />;
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;
  if (!form) return <EmptyState title="No profile found" message="Add a profile object to db.json." />;

  const initials = profile.name?.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const details = [["Major", profile.major], ["Academic Year", profile.year]];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-headline-lg font-semibold tracking-tight">Profile &amp; Settings</h1>
        <p className={`text-body-md ${muted}`}>Manage your personal information, appearance, and workspace preferences</p>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className={`lg:col-span-4 p-6 space-y-6 ${card}`}>
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="w-20 h-20 rounded-full bg-light-primary text-white text-headline-lg font-semibold flex items-center justify-center">
              {initials}
            </div>
            <div className="space-y-1 max-w-full">
              <h2 className="text-title-lg font-semibold">{profile.name}</h2>
              <p className={`text-body-sm break-all ${muted}`}>{profile.email}</p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-light-primary-tint dark:bg-dark-primary-tint text-light-on-primary-tint dark:text-dark-on-primary-tint text-label-md font-medium">
              {initials} · Active Student
            </span>
          </div>
          <div className={`pt-5 border-t ${border} space-y-3 text-body-sm`}>
            {details.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-3">
                <span className={muted}>{label}</span>
                <span className="font-medium text-right">{value}</span>
              </div>
            ))}
            <div className="flex justify-between">
              <span className={muted}>Account Status</span>
              <span className="font-medium text-light-success dark:text-dark-success">Verified</span>
            </div>
          </div>
        </aside>

        <div className={`lg:col-span-8 p-6 sm:p-8 space-y-8 ${card}`}>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-title-lg font-semibold">Account Information</h2>
                <p className={`text-body-sm ${muted}`}>Edit your personal and academic profile details</p>
              </div>
              <button
                type="button"
                onClick={() => nameRef.current.focus()}
                className={`${anim} px-3 py-1.5 rounded border ${border} text-label-md font-medium shrink-0 hover:bg-light-surface-container dark:hover:bg-dark-surface-container`}
              >
                Edit Profile
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FIELDS.map((f) => (
                <label key={f.name} className="block space-y-1.5">
                  <span className="block text-label-md font-medium">{f.label}</span>
                  <input
                    ref={f.name === "name" ? nameRef : null}
                    name={f.name}
                    type={f.type}
                    value={form[f.name]}
                    onChange={handleChange}
                    required
                    className={input}
                  />
                </label>
              ))}
              <label className="block space-y-1.5">
                <span className="block text-label-md font-medium">Academic Year</span>
                <select name="year" value={form.year} onChange={handleChange} className={`${input} cursor-pointer`}>
                  {YEARS.map((y) => (
                    <option key={y} value={`${y} Yr`}>{y} Year</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span
                role="status"
                className={`text-body-sm font-medium ${status.type === "error" ? "text-light-error dark:text-dark-error" : "text-light-success dark:text-dark-success"}`}
              >
                {status.text}
              </span>
              <button
                type="submit"
                disabled={saving}
                className={`${anim} px-4 py-2 rounded bg-light-primary text-white text-label-lg font-medium hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed shrink-0`}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>

          <hr className={border} />

          <div className="space-y-4">
            <div>
              <h2 className="text-title-lg font-semibold">Appearance</h2>
              <p className={`text-body-sm ${muted}`}>Select Light or Dark theme for Campus Flow</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ThemeCard mode="light" active={profile.theme === "light"} onSelect={() => save(() => setThemeMode("light"))} />
              <ThemeCard mode="dark" active={profile.theme === "dark"} onSelect={() => save(() => setThemeMode("dark"))} />
            </div>
          </div>

          <hr className={border} />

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
                  onChange={(e) => save(() => updateProfile({ ...profile, [p.key]: e.target.checked }))}
                  className="w-4 h-4 accent-light-primary cursor-pointer"
                />
              </label>
            ))}
          </div>
        </div>
      </section>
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