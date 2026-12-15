import { Link } from "react-router-dom";
import PriorityBadge from "../../../components/PriorityBadge";

export default function UpcomingDeadlinesCard({ tasks, getCourseCode }) {
  const upcoming = [...tasks]
    .filter((t) => t.status !== "Completed")
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 3);

  return (
    <div className="lg:col-span-6 bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-6 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-title-lg font-semibold">Upcoming Deadlines</h2>
        <Link
          to="/tasks"
          className="text-label-lg font-medium text-light-primary dark:text-dark-primary hover:underline"
        >
          View all
        </Link>
      </div>

      {upcoming.length === 0 ? (
        <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant py-4">
          No upcoming deadlines! You&apos;re all caught up.
        </p>
      ) : (
        <div className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
          {upcoming.map((task) => (
            <div
              key={task.id}
              className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <Link
                  to={`/tasks/${task.id}`}
                  className="text-title-sm font-semibold hover:text-light-primary dark:hover:text-dark-primary block truncate"
                >
                  {task.title}
                </Link>
                <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {getCourseCode(task.courseId)} · {task.dueDate}
                </span>
              </div>
              <PriorityBadge priority={task.priority} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
