import { BookOpen, CheckSquare, CheckCircle2, Clock } from "lucide-react";

export default function StatsCards({
  totalCourses,
  totalTasks,
  completedTasks,
  inProgressTasks,
  todoTasks,
}) {
  const pendingTasks = inProgressTasks + todoTasks;
  const completionRate =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const cards = [
    {
      label: "Total Courses",
      value: totalCourses,
      sub: "Fall Semester 2026",
      subClass:
        "text-light-on-surface-variant dark:text-dark-on-surface-variant",
      iconWrap:
        "bg-light-primary-tint dark:bg-dark-primary-tint text-light-on-primary-tint dark:text-dark-on-primary-tint",
      Icon: BookOpen,
    },
    {
      label: "Total Tasks",
      value: totalTasks,
      sub: `Across ${totalCourses} courses`,
      subClass:
        "text-light-on-surface-variant dark:text-dark-on-surface-variant",
      iconWrap:
        "bg-light-surface-container dark:bg-dark-surface-container text-light-on-secondary-container dark:text-dark-on-secondary-container",
      Icon: CheckSquare,
    },
    {
      label: "Completed Tasks",
      value: completedTasks,
      sub: `${completionRate}% completion rate`,
      subClass:
        "text-light-on-success-container dark:text-dark-on-success-container",
      iconWrap:
        "bg-light-success-container dark:bg-dark-success-container text-light-on-success-container dark:text-dark-on-success-container",
      Icon: CheckCircle2,
    },
    {
      label: "Pending Tasks",
      value: pendingTasks,
      sub: `${inProgressTasks} in progress · ${todoTasks} to do`,
      subClass:
        "text-light-on-warning-container dark:text-dark-on-warning-container",
      iconWrap:
        "bg-light-warning-container dark:bg-dark-warning-container text-light-on-warning-container dark:text-dark-on-warning-container",
      Icon: Clock,
    },
  ];

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {cards.map(({ label, value, sub, subClass, iconWrap, Icon }) => (
        <div
          key={label}
          className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-5 shadow-sm flex items-start justify-between"
        >
          <div className="space-y-1.5">
            <span className="block text-label-md font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {label}
            </span>
            <p className="text-display-lg-mobile font-bold">{value}</p>
            <span className={`block text-body-sm ${subClass}`}>{sub}</span>
          </div>
          <div
            className={`w-10 h-10 rounded flex items-center justify-center shrink-0 ${iconWrap}`}
          >
            <Icon className="w-5 h-5" />
          </div>
        </div>
      ))}
    </section>
  );
}
