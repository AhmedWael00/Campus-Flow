import { useState, useEffect, useRef } from "react";
import { border, muted, input, anim } from "./styles";

const YEARS = ["1st", "2nd", "3rd", "4th"];
const FIELDS = [
  { name: "name", label: "Full Name", type: "text" },
  { name: "email", label: "Email Address", type: "email" },
  { name: "major", label: "Major", type: "text" },
];
export default function AccountForm({ profile, updateProfile }) {
  // form = null معناها إن الحقول مقفولة
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });
  const nameRef = useRef(null);
  const isEditing = form !== null;

  // التركيز على الاسم أول ما التعديل يبدأ
  useEffect(() => {
    if (isEditing) nameRef.current.focus();
  }, [isEditing]);

  const startEditing = () => {
    setStatus({ type: "", text: "" });
    setForm({
      name: profile.name || "",
      email: profile.email || "",
      major: profile.major || "",
      year: (profile.year || "1st Yr").replace("Year", "Yr"),
    });
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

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
      setForm(null);
      setStatus({ type: "success", text: "Changes saved successfully." });
    } catch {
      setStatus({ type: "error", text: "Could not save changes. Try again." });
    } finally {
      setSaving(false);
    }
  };

  // وقت التعديل بنعرض form، وغير كده بيانات البروفايل
  const values = form ?? { ...profile, year: (profile.year || "").replace("Year", "Yr") };
  return (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-title-lg font-semibold">Account Information</h2>
                <p className={`text-body-sm ${muted}`}>Your personal and academic profile details</p>
              </div>
              {!isEditing && (
                <button
                  key="edit"
                  type="button"
                  onClick={startEditing}
                  className={`${anim} px-4 py-2 rounded bg-light-primary text-white text-label-lg font-medium hover:opacity-90 shrink-0`}
                >
                  Edit Profile
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FIELDS.map((f) => (
                <label key={f.name} className="block space-y-1.5">
                  <span className="block text-label-md font-medium">{f.label}</span>
                  <input
                    ref={f.name === "name" ? nameRef : null}
                    name={f.name}
                    type={f.type}
                    value={values[f.name] || ""}
                    onChange={handleChange}
                    disabled={!isEditing}
                    required
                    className={input}
                  />
                </label>
              ))}
              <label className="block space-y-1.5">
                <span className="block text-label-md font-medium">Academic Year</span>
                <select name="year" value={values.year} onChange={handleChange} disabled={!isEditing} className={`${input} cursor-pointer`}>
                  {YEARS.map((y) => (
                    <option key={y} value={`${y} Yr`}>{y} Year</option>
                  ))}
                </select>
              </label>
            </div>

            <p
              role="status"
              className={`text-body-sm font-medium ${status.type === "error" ? "text-light-error dark:text-dark-error" : "text-light-success dark:text-dark-success"}`}
            >
              {status.text}
            </p>

            {isEditing && (
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setForm(null);
                    setStatus({ type: "", text: "" });
                  }}
                  className={`${anim} px-4 py-2 rounded border ${border} text-label-lg font-medium`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className={`${anim} px-4 py-2 rounded bg-light-primary text-white text-label-lg font-medium disabled:opacity-60`}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            )}
          </form>
  );
}
