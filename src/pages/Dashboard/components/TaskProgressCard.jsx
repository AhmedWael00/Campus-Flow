import StatusBadge from "../../../components/StatusBadge";

export default function TaskProgressCard({
  totalTasks,
  todoTasks,
  inProgressTasks,
  completedTasks,
}) {
  const getPercent = (count) =>
    totalTasks > 0 ? Math.round((count / totalTasks) * 100) : 0;

  const rows = [
    {
      status: "To Do",
      count: todoTasks,
      percent: getPercent(todoTasks),
      barColor: "bg-light-secondary",
    },
    {
      status: "In Progress",
      count: inProgressTasks,
      percent: getPercent(inProgressTasks),
      barColor: "bg-light-primary",
    },
    {
      status: "Completed",
      count: completedTasks,
      percent: getPercent(completedTasks),
      barColor: "bg-light-success",
    },
  ];

  return (
    <div className="lg:col-span-5 bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-6 shadow-sm space-y-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-title-lg font-semibold">Task Progress</h2>
          <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
            Distribution by current status
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-light-primary-tint dark:bg-dark-primary-tint text-light-on-primary-tint dark:text-dark-on-primary-tint text-label-md font-medium">
          {getPercent(completedTasks)}% Done
        </span>
      </div>

      <div className="space-y-4">
        {rows.map((row) => (
          <div key={row.status} className="space-y-2">
            <div className="flex items-center justify-between">
              <StatusBadge status={row.status} />
              <span className="text-body-sm font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {row.count} tasks ({row.percent}%)
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${row.barColor}`}
                style={{ width: `${row.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
