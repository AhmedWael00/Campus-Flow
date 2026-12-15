import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  GraduationCap,
  LayoutGrid,
  BookOpen,
  CheckSquare,
  Settings,
  Sun,
  Moon,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { getTasks } from "../api/tasksApi";

export default function Sidebar({ mobileOpen, onClose, collapsed, onToggleCollapse }) {
  const { profile, setThemeMode, refreshKey } = useAppContext();
  const [tasks, setTasks] = useState([]);

  // جلب التاسكات لحساب العداد ونسبة الإنجاز الأسبوعي
  useEffect(() => {
    getTasks()
      .then((res) => setTasks(res.data))
      .catch(() => {});
  }, [refreshKey]);

  const totalCount = tasks.length;
  const completedCount = tasks.filter((t) => t.status === "Completed").length;
  const weeklyPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2 rounded text-label-lg font-medium transition-colors ${
      isActive
        ? "bg-light-primary-tint dark:bg-dark-primary-tint text-light-on-primary-tint dark:text-dark-on-primary-tint"
        : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
    }`;

  return (
    <>
      {mobileOpen && <div onClick={onClose} className="fixed inset-0 z-30 bg-black/40 md:hidden" />}

      <aside
        className={`fixed inset-y-0 left-0 z-40 bg-light-surface dark:bg-dark-surface border-r border-light-outline-variant dark:border-dark-outline-variant flex flex-col justify-between transition-all duration-200 ${
          collapsed ? "md:w-[76px]" : "w-[260px]"
        } ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        <div className="flex-1 overflow-y-auto">
          {/* اللوجو وزرار التصغير */}
          <div className="px-4 py-4 border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-2">
            <Link to="/" className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded bg-light-primary text-white flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              {!collapsed && (
                <div className="min-w-0">
                  <span className="block text-title-md font-semibold leading-tight">Campus Flow</span>
                  <span className="block text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Student Workspace
                  </span>
                </div>
              )}
            </Link>

            <button
              type="button"
              onClick={onToggleCollapse}
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="hidden md:flex w-8 h-8 rounded items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container shrink-0"
            >
              {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
            </button>

            <button type="button" onClick={onClose} className="md:hidden p-1 text-light-on-surface-variant">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="px-3 py-4 space-y-4">
            {/* MAIN MENU */}
            <div className="space-y-1">
              {!collapsed && (
                <p className="px-3 text-label-sm font-medium uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Main Menu
                </p>
              )}
              <nav className="space-y-1">
                <NavLink to="/" end className={linkClass} onClick={onClose}>
                  <LayoutGrid className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>Dashboard</span>}
                </NavLink>
                <NavLink to="/courses" className={linkClass} onClick={onClose}>
                  <BookOpen className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>My Courses</span>}
                </NavLink>
                <NavLink to="/tasks" className={linkClass} onClick={onClose}>
                  <CheckSquare className="w-4 h-4 shrink-0" />
                  {!collapsed && (
                    <span className="flex-1 flex items-center justify-between">
                      <span>My Tasks</span>
                      <span className="px-2 py-0.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-label-sm">
                        {totalCount}
                      </span>
                    </span>
                  )}
                </NavLink>
              </nav>
            </div>

            {/* ACCOUNT */}
            <div className="pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant space-y-1">
              {!collapsed && (
                <p className="px-3 text-label-sm font-medium uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Account
                </p>
              )}
              <NavLink to="/profile" className={linkClass} onClick={onClose}>
                <Settings className="w-4 h-4 shrink-0" />
                {!collapsed && <span>Profile &amp; Settings</span>}
              </NavLink>
            </div>

            {/* Weekly Goal Widget */}
            {!collapsed && (
              <div className="pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
                <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-label-md font-medium">Weekly Goal</span>
                    <span className="text-label-md font-medium text-light-primary dark:text-dark-primary">
                      {weeklyPercent}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
                    <div
                      className="h-full rounded-full bg-light-primary dark:bg-dark-primary transition-all"
                      style={{ width: `${weeklyPercent}%` }}
                    />
                  </div>
                  <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {completedCount} of {totalCount} tasks completed
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* الفوتر السفلي (Light/Dark + البروفايل) */}
        <div className="p-3.5 border-t border-light-outline-variant dark:border-dark-outline-variant space-y-3">
          <div className="grid grid-cols-2 gap-1 p-1 rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
            <button
              type="button"
              onClick={() => setThemeMode("light")}
              className={`flex items-center justify-center gap-1.5 py-1.5 rounded text-label-md font-medium ${
                profile.theme === "light" ? "bg-light-surface text-light-on-surface shadow-sm" : "text-light-on-surface-variant"
              }`}
            >
              <Sun className="w-3.5 h-3.5 shrink-0" />
              {!collapsed && <span>Light</span>}
            </button>
            <button
              type="button"
              onClick={() => setThemeMode("dark")}
              className={`flex items-center justify-center gap-1.5 py-1.5 rounded text-label-md font-medium ${
                profile.theme === "dark" ? "bg-dark-surface text-dark-on-surface shadow-sm" : "text-dark-on-surface-variant"
              }`}
            >
              <Moon className="w-3.5 h-3.5 shrink-0" />
              {!collapsed && <span>Dark</span>}
            </button>
          </div>

          <Link
            to="/profile"
            onClick={onClose}
            className="flex items-center gap-2.5 p-1.5 rounded hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
          >
            <div className="w-9 h-9 rounded-full bg-light-primary text-white font-semibold flex items-center justify-center shrink-0">
              {profile.name?.charAt(0) || "A"}
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-title-sm font-semibold truncate">{profile.name}</p>
                <p className="text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                  {profile.major} · {profile.year}
                </p>
              </div>
            )}
          </Link>
        </div>
      </aside>
    </>
  );
}