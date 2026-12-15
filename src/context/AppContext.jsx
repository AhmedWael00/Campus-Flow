import { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axios";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [profile, setProfile] = useState({
    name: "Ahmed Wael",
    email: "student@university.edu.eg",
    major: "Computer Science",
    year: "4th Yr",
    theme: "light",
  });
  const [refreshKey, setRefreshKey] = useState(0);

  // تحميل بيانات البروفايل من db.json
  useEffect(() => {
    api
      .get("/profile")
      .then((res) => setProfile(res.data))
      .catch((err) => console.error("Failed to load profile:", err));
  }, []);

  // تطبيق كلاس dark على صفحة HTML بالكامل
  useEffect(() => {
    const root = document.documentElement;
    if (profile.theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [profile.theme]);

  const updateProfile = async (updatedData) => {
    const res = await api.put("/profile", updatedData);
    setProfile(res.data);
    return res.data;
  };

  const setThemeMode = async (mode) => {
    if (profile.theme === mode) return;
    await updateProfile({ ...profile, theme: mode });
  };

  // دالة يناديها أي عضو في التيم بعد الإضافة/التعديل/الحذف لتحديث السايدبار
  const triggerRefresh = () => setRefreshKey((prev) => prev + 1);

  return (
    <AppContext.Provider
      value={{
        profile,
        updateProfile,
        setThemeMode,
        refreshKey,
        triggerRefresh,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => useContext(AppContext);
