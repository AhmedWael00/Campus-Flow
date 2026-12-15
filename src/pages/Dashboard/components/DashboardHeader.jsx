import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

export default function DashboardHeader({ studentName }) {
  // بناخد الاسم الأول بس للترحيب
  const firstName = studentName ? studentName.split(" ")[0] : "Ahmed";

  return (
    <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="space-y-1">
        <h1 className="text-headline-lg font-semibold tracking-tight">
          Good morning, {firstName}!
        </h1>
        <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          You&apos;re halfway through this week&apos;s academic goals. Keep the
          momentum going.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Link
          to="/tasks"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container text-label-lg font-medium shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Task</span>
        </Link>

        <Link
          to="/courses"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-white hover:opacity-95 text-label-lg font-medium shadow-sm transition-opacity"
        >
          <Plus className="w-4 h-4" />
          <span>Add Course</span>
        </Link>
      </div>
    </section>
  );
}
