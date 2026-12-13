import { useState, useEffect } from "react";
import { getCourses } from "../../api/coursesApi";
import { getTasks } from "../../api/tasksApi";
import { useAppContext } from "../../context/AppContext";
import Loader from "../../components/Loader";
import ErrorMessage from "../../components/ErrorMessage";
import DashboardHeader from "./components/DashboardHeader";
import StatsCards from "./components/StatsCards";
import TaskProgressCard from "./components/TaskProgressCard";
import WeeklyProductivityCard from "./components/WeeklyProductivityCard";
import UpcomingDeadlinesCard from "./components/UpcomingDeadlinesCard";
import RecentTasksCard from "./components/RecentTasksCard";

export default function Dashboard() {
  const { profile, refreshKey } = useAppContext();

  const [courses, setCourses] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  // جلب الكورسات والتاسكات من الـ API وتحديث الـ State بعد وصول الرد
  useEffect(() => {
    let isMounted = true;

    Promise.all([getCourses(), getTasks()])
      .then(([coursesRes, tasksRes]) => {
        if (!isMounted) return;
        setCourses(coursesRes.data);
        setTasks(tasksRes.data);
        setError("");
        setLoading(false);
      })
      .catch(() => {
        if (!isMounted) return;
        setError(
          "Failed to load dashboard data. Make sure JSON Server is running on port 5000.",
        );
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [refreshKey, retryCount]);

  // دالة إعادة المحاولة عند الضغط على Try Again
  const handleRetry = () => {
    setLoading(true);
    setError("");
    setRetryCount((prev) => prev + 1);
  };

  if (loading) return <Loader text="Loading your workspace..." />;
  if (error) return <ErrorMessage message={error} onRetry={handleRetry} />;

  // حساب أعداد التاسكات حسب الحالة
  const completedTasks = tasks.filter((t) => t.status === "Completed").length;
  const inProgressTasks = tasks.filter(
    (t) => t.status === "In Progress",
  ).length;
  const todoTasks = tasks.filter((t) => t.status === "To Do").length;

  // تحويل courseId إلى كود الكورس (مثل CS401)
  const getCourseCode = (courseId) => {
    const found = courses.find((c) => String(c.id) === String(courseId));
    return found ? found.code : "General";
  };

  return (
    <div className="space-y-6">
      <DashboardHeader studentName={profile.name} />

      <StatsCards
        totalCourses={courses.length}
        totalTasks={tasks.length}
        completedTasks={completedTasks}
        inProgressTasks={inProgressTasks}
        todoTasks={todoTasks}
      />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <TaskProgressCard
          totalTasks={tasks.length}
          todoTasks={todoTasks}
          inProgressTasks={inProgressTasks}
          completedTasks={completedTasks}
        />
        <WeeklyProductivityCard tasks={tasks} />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <UpcomingDeadlinesCard tasks={tasks} getCourseCode={getCourseCode} />
        <RecentTasksCard tasks={tasks} getCourseCode={getCourseCode} />
      </section>
    </div>
  );
}
