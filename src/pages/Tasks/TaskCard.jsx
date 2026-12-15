export default function TaskCard({
  task,
  courseCode,
  onStatusChange,
  onDelete,
  isKanban = false,
}) {
  if (isKanban) {
    return (
      <div className="bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700 space-y-1">
        <span className="text-xs text-blue-600 font-mono">{courseCode}</span>
        <p className="font-medium text-sm">{task.title}</p>
        <p className="text-xs text-slate-500">
          {task.dueDate} · {task.priority}
        </p>
      </div>
    );
  }

  return (
    <div className="p-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <p className="font-semibold">
          {task.title}{" "}
          <span className="text-xs px-2 py-0.5 rounded bg-blue-100 text-blue-800">
            {courseCode}
          </span>
        </p>
        {task.description && (
          <p className="text-sm text-slate-500">{task.description}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs text-slate-500">{task.dueDate}</span>
        <span className="text-xs px-2 py-1 rounded bg-slate-100 dark:bg-slate-700">
          {task.priority}
        </span>

        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          className="text-xs px-2 py-1 rounded border bg-slate-50 dark:bg-slate-900"
        >
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <button
          type="button"
          onClick={() => onDelete(task.id)}
          className="text-xs text-red-600 hover:underline"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
