import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, Search, Bell, ChevronDown } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { getTasks } from "../api/tasksApi";

export default function Header({ onOpenMobile }) {
  const { profile, refreshKey } = useAppContext();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [showNotifs, setShowNotifs] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [upcomingTasks, setUpcomingTasks] = useState([]);

  // جلب المواعيد القريبة لقائمة الإشعارات
  useEffect(() => {
    getTasks()
      .then((res) => {
        const pending = res.data.filter((t) => t.status !== "Completed").slice(0, 3);
        setUpcomingTasks(pending);
      })
      .catch(() => {});
  }, [refreshKey]);

  const getPageTitle = () => {
    if (pathname === "/") return "Dashboard";
    if (pathname.startsWith("/courses")) return "My Courses";
    if (pathname.startsWith("/tasks")) return "My Tasks";
    if (pathname.startsWith("/profile")) return "Profile & Settings";
    return "Page";
  };

  const handleGlobalSearch = (e) => {
    e.preventDefault();
    navigate(searchQuery.trim() ? `/tasks?search=${encodeURIComponent(searchQuery.trim())}` : "/tasks");
  };

  return (
    <header className="sticky top-0 z-20 h-16 bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-sm border-b border-light-outline-variant dark:border-dark-outline-variant px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      {/* زرار الموبايل + الـ Breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobile}
          aria-label="Open navigation menu"
          className="md:hidden w-9 h-9 rounded border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center shrink-0"
        >
          <Menu className="w-4 h-4" />
        </button>
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          <span>Campus Flow</span>
          <span>/</span>
          <span className="text-light-on-surface dark:text-dark-on-surface font-medium">{getPageTitle()}</span>
        </nav>
      </div>

      {/* البحث العام + الإشعارات + قائمة اليوزر */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <form onSubmit={handleGlobalSearch} className="hidden sm:block relative w-56 lg:w-72">
          <Search className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses, tasks..."
            className="w-full pl-9 pr-3 py-1.5 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-sm focus:outline-none focus:ring-2 focus:ring-light-primary"
          />
        </form>

        {/* جرس الإشعارات */}
        <div className="relative">
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => {
              setShowNotifs(!showNotifs);
              setShowUserMenu(false);
            }}
            className="relative w-9 h-9 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container flex items-center justify-center text-light-on-surface-variant"
          >
            <Bell className="w-4 h-4" />
            {upcomingTasks.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-light-error" />
            )}
          </button>

          {showNotifs && (
            <div className="absolute right-0 mt-2 w-72 bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-md shadow-lg p-3 space-y-2 z-50">
              <p className="text-title-sm font-semibold">Upcoming Deadlines</p>
              <div className="border-t border-light-outline-variant dark:border-dark-outline-variant pt-2 space-y-2">
                {upcomingTasks.length === 0 ? (
                  <p className="text-body-sm text-light-on-surface-variant">No pending deadlines.</p>
                ) : (
                  upcomingTasks.map((t) => (
                    <Link
                      key={t.id}
                      to={`/tasks/${t.id}`}
                      onClick={() => setShowNotifs(false)}
                      className="block text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary"
                    >
                      • <strong className="text-light-on-surface dark:text-dark-on-surface">{t.title}</strong> is due {t.dueDate}.
                    </Link>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* قائمة اليوزر المنسدلة */}
        <div className="relative">
          <button
            type="button"
            aria-label="User menu"
            onClick={() => {
              setShowUserMenu(!showUserMenu);
              setShowNotifs(false);
            }}
            className="flex items-center gap-2 p-1 rounded-full hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
          >
            <div className="w-8 h-8 rounded-full bg-light-primary text-white text-label-md font-semibold flex items-center justify-center">
              {profile.name?.charAt(0) || "A"}
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-light-on-surface-variant hidden sm:block" />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-md shadow-lg py-1.5 z-50">
              <Link
                to="/profile"
                onClick={() => setShowUserMenu(false)}
                className="block px-4 py-2 text-body-sm hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
              >
                Profile &amp; Settings
              </Link>
              <Link
                to="/courses"
                onClick={() => setShowUserMenu(false)}
                className="block px-4 py-2 text-body-sm hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
              >
                My Courses
              </Link>
              <Link
                to="/tasks"
                onClick={() => setShowUserMenu(false)}
                className="block px-4 py-2 text-body-sm hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
              >
                My Tasks
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}