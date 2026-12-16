import { ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";
import PriorityBadge from "../../../components/PriorityBadge";

const statuses = ["To Do", "In Progress", "Completed"];

function formatDate(value) {
  if (!value) return "Not set";
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("en", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(date);
}

export default function TaskMetadataCard({
  task,
  course,
  saving,
  onStatusChange,
}) {
  const courseName = course
    ? `${course.code ? `${course.code} · ` : ""}${course.name}`
    : "Course details unavailable";

  return (
    <aside className="space-y-5 rounded-md border border-light-outline-variant bg-light-surface p-6 shadow-sm dark:border-dark-outline-variant dark:bg-dark-surface lg:col-span-4">
      <h2 className="text-title-md font-semibold">Task Details</h2>
      <div className="space-y-4">
        <div className="space-y-1">
          <span className="block text-label-md font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Associated Course
          </span>
          {course ? (
            <Link
              to={`/courses/${course.id}`}
              className="inline-flex items-center gap-1.5 text-body-md font-medium text-light-primary hover:underline dark:text-dark-primary"
            >
              <span>{courseName}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          ) : (
            <span className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {courseName}
            </span>
          )}
        </div>

        <div className="space-y-1">
          <span className="block text-label-md font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Due Date
          </span>
          <div className="flex items-center gap-2 text-body-md font-medium">
            <CalendarDays className="h-4 w-4 text-light-on-surface-variant dark:text-dark-on-surface-variant" />
            {formatDate(task.dueDate)}
          </div>
        </div>

        <div className="space-y-1">
          <span className="block text-label-md font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Priority Level
          </span>
          <PriorityBadge priority={task.priority} />
        </div>

        <label className="block space-y-1.5">
          <span className="block text-label-md font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Update Status
          </span>
          <span className="relative block">
            <Clock3 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-light-on-surface-variant dark:text-dark-on-surface-variant" />
            <select
              value={task.status || "To Do"}
              disabled={saving}
              onChange={(event) => onStatusChange(event.target.value)}
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-low py-2 pl-9 pr-3 text-body-md font-medium dark:border-dark-outline-variant dark:bg-dark-surface-container-low"
            >
              {statuses.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </span>
        </label>

        {saving && (
          <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Saving changes...
          </p>
        )}

        <div className="space-y-2 border-t border-light-outline-variant pt-4 text-body-sm dark:border-dark-outline-variant">
          <div className="flex items-center justify-between gap-3">
            <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Created
            </span>
            <span className="font-medium">
              {formatDate(task.createdAt || task.createdDate)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Last Updated
            </span>
            <span className="font-medium">
              {formatDate(task.updatedAt || task.updatedDate || task.dueDate)}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
