export default function WeeklyProductivityCard({ tasks }) {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const orderedDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  // حساب عدد التاسكات المكتملة في كل يوم من أيام الأسبوع بناءً على dueDate
  const completedTasks = tasks.filter((t) => t.status === "Completed");
  const countsByDay = orderedDays.map((dayName) => {
    const count = completedTasks.filter((t) => {
      if (!t.dueDate) return false;
      const dayIndex = new Date(t.dueDate).getDay();
      return days[dayIndex] === dayName;
    }).length;
    return { day: dayName, count };
  });

  const maxCount = Math.max(...countsByDay.map((d) => d.count), 1);

  return (
    <div className="lg:col-span-7 bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-6 shadow-sm flex flex-col justify-between space-y-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-title-lg font-semibold">Weekly Productivity</h2>
          <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
            Completed tasks distribution across the week
          </p>
        </div>
        <span className="text-label-md font-medium text-light-on-success-container dark:text-dark-on-success-container bg-light-success-container dark:bg-dark-success-container px-2.5 py-1 rounded-full">
          {completedTasks.length} completed
        </span>
      </div>

      <div className="grid grid-cols-7 gap-3 items-end h-40 pt-4">
        {countsByDay.map(({ day, count }) => {
          // حساب ارتفاع العمود كنسبة مئوية (بحد أدنى 12px لو صفر)
          const heightPx =
            count === 0
              ? 12
              : Math.max(24, Math.round((count / maxCount) * 105));
          const isHigh = count >= Math.ceil(maxCount / 2) && count > 0;

          return (
            <div
              key={day}
              className="flex flex-col items-center gap-2 h-full justify-end"
            >
              <span className="text-label-sm font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {count}
              </span>
              <div
                style={{ height: `${heightPx}px` }}
                className={`w-full max-w-9 rounded-t transition-all duration-300 ${
                  count === 0
                    ? "bg-light-surface-container dark:bg-dark-surface-container"
                    : isHigh
                      ? "bg-light-primary dark:bg-dark-primary"
                      : "bg-light-primary-tint dark:bg-dark-primary-tint"
                }`}
              />
              <span className="text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {day}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
