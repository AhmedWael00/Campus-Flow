import { useState, useEffect } from "react";
import api from "../../api/axios";
import { useAppContext } from "../../context/AppContext";
import Loader from "../../components/Loader";
import ErrorMessage from "../../components/ErrorMessage";
import EmptyState from "../../components/EmptyState";
import ProfileCard from "./components/ProfileCard";
import AccountForm from "./components/AccountForm";
import ThemeSelector from "./components/ThemeSelector";
import Preferences from "./components/Preferences";
import { card, border, muted } from "./components/styles";

export default function Profile() {
  const { profile, updateProfile, setThemeMode } = useAppContext();
  const [hasProfile, setHasProfile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saveError, setSaveError] = useState("");

  // تحميل بيانات البروفايل
  useEffect(() => {
    api
      .get("/profile")
      .then(({ data }) => setHasProfile(Boolean(data?.name)))
      .catch(() => setError("Failed to load your profile. Make sure json-server is running."))
      .finally(() => setLoading(false));
  }, []);

  // لحفظ الـ theme والـ preferences
  const save = async (action) => {
    setSaveError("");
    try {
      await action();
    } catch {
      setSaveError("Could not save changes. Try again.");
    }
  };

  if (loading) return <Loader text="Loading profile..." />;
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;
  if (!hasProfile) return <EmptyState title="No profile found" message="Add a profile object to db.json." />;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-headline-lg font-semibold tracking-tight">Profile &amp; Settings</h1>
        <p className={`text-body-md ${muted}`}>Manage your personal information, appearance, and workspace preferences</p>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <ProfileCard profile={profile} />

        <div className={`lg:col-span-8 p-6 sm:p-8 space-y-8 ${card}`}>
          <AccountForm profile={profile} updateProfile={updateProfile} />
          <hr className={border} />
          <ThemeSelector theme={profile.theme} onSelect={(mode) => save(() => setThemeMode(mode))} />
          <hr className={border} />
          <Preferences
            profile={profile}
            onToggle={(key, value) => save(() => updateProfile({ ...profile, [key]: value }))}
          />
          {saveError && <p className="text-body-sm text-light-error dark:text-dark-error">{saveError}</p>}
        </div>
      </section>
    </div>
  );
}
