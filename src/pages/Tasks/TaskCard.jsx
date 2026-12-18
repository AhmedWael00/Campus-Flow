import { Link } from "react-router-dom";

// Colors for priority and status badges
const PRIORITY_STYLE = {
  High: "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300",
  Medium: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  Low: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
};

const STATUS_STYLE = {
  "To Do": "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200",
  "In Progress": "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  Completed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
};

export default function TaskCard({ task, courseCode, onEdit, onDelete, kanban = false }) {
  const pStyle = PRIORITY_STYLE[task.priority] || PRIORITY_STYLE.Medium;
  const sStyle = STATUS_STYLE[task.status] || STATUS_STYLE["To Do"];

  // Compact card layout for Kanban columns
  if (kanban) {
    return (
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md p-3.5 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-mono text-xs">
            {courseCode}
          </span>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => onEdit(task)}
              className="px-1.5 py-0.5 text-xs rounded hover:bg-slate-100 dark:hover:bg-slate-700"
            >
              ✎
            </button>
            <button
              type="button"
              onClick={() => onDelete(task)}
              className="px-1.5 py-0.5 text-xs rounded text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
            >
              🗑
            </button>
          </div>
        </div>

        <Link to={`/tasks/${task.id}`} className="block text-sm font-semibold hover:text-blue-600">
          {task.title}
        </Link>

        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500">{task.dueDate || "-"}</span>
          <span className={`px-2 py-0.5 rounded-full font-medium ${pStyle}`}>
            {task.priority || "Medium"}
          </span>
        </div>
      </div>
    );
  }

  // Row layout for List view
  return (
    <article className="px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-900/40">
      <div className="space-y-1 min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <Link to={`/tasks/${task.id}`} className="text-sm font-semibold hover:text-blue-600">
            {task.title}
          </Link>
          <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-mono text-xs">
            {courseCode}
          </span>
        </div>
        <p className="text-sm text-slate-500 truncate">{task.description || "No description"}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3 shrink-0">
        <span className="text-sm text-slate-500">{task.dueDate || "-"}</span>
        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${pStyle}`}>
          {task.priority || "Medium"}
        </span>
        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${sStyle}`}>
          {task.status || "To Do"}
        </span>

        <div className="flex items-center gap-1">
          <Link
            to={`/tasks/${task.id}`}
            className="w-8 h-8 rounded hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center"
          >
            👁
          </Link>
          <button
            type="button"
            onClick={() => onEdit(task)}
            className="w-8 h-8 rounded hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center"
          >
            ✎
          </button>
          <button
            type="button"
            onClick={() => onDelete(task)}
            className="w-8 h-8 rounded hover:bg-red-50 dark:hover:bg-red-950 text-red-600 flex items-center justify-center"
          >
            🗑
          </button>
        </div>
      </div>
    </article>
  );
}
