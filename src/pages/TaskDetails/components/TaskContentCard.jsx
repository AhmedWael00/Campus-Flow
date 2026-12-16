import { CheckCircle2, Circle, Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import PriorityBadge from "../../../components/PriorityBadge";

export default function TaskContentCard({ task, course, onEdit, onDelete }) {
  const checklist = Array.isArray(task.checklist) ? task.checklist : [];

  return (
    <section className="space-y-6 rounded-md border border-light-outline-variant bg-light-surface p-6 shadow-sm dark:border-dark-outline-variant dark:bg-dark-surface sm:p-8 lg:col-span-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="space-y-2">
          {course && (
            <Link
              to={`/courses/${course.id}`}
              className="inline-flex rounded bg-light-primary-tint px-2.5 py-1 font-mono text-mono-sm font-medium text-light-on-primary-tint hover:underline dark:bg-dark-primary-tint dark:text-dark-on-primary-tint"
            >
              {course.code ? `${course.code} · ` : ""}
              {course.name}
            </Link>
          )}
          <h1 className="text-headline-lg font-semibold tracking-tight text-light-on-surface dark:text-dark-on-surface">
            {task.title}
          </h1>
          <PriorityBadge priority={task.priority} />
        </div>

        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center gap-1.5 rounded border border-light-outline-variant px-3.5 py-2 text-label-lg font-medium hover:bg-light-surface-container dark:border-dark-outline-variant dark:hover:bg-dark-surface-container"
          >
            <Pencil className="h-4 w-4" /> Edit Task
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="inline-flex items-center gap-1.5 rounded border border-light-outline-variant px-3.5 py-2 text-label-lg font-medium text-light-error hover:bg-light-error-container dark:border-dark-outline-variant dark:text-dark-error dark:hover:bg-dark-error-container"
          >
            <Trash2 className="h-4 w-4" /> Delete
          </button>
        </div>
      </div>

      <div className="space-y-3 border-t border-light-outline-variant pt-5 dark:border-dark-outline-variant">
        <h2 className="text-title-md font-semibold">Description</h2>
        <p className="whitespace-pre-line text-body-md leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {task.description || "No description has been added for this task."}
        </p>
      </div>

      <div className="space-y-3 border-t border-light-outline-variant pt-5 dark:border-dark-outline-variant">
        <h2 className="text-title-md font-semibold">Checklist</h2>
        {checklist.length ? (
          <ul className="space-y-2.5 text-body-md">
            {checklist.map((item, index) => {
              const done =
                typeof item === "string" ? false : Boolean(item.completed);
              const label = typeof item === "string" ? item : item.title;
              return (
                <li
                  key={`${label}-${index}`}
                  className={`flex items-start gap-2.5 ${done ? "text-light-on-surface-variant dark:text-dark-on-surface-variant" : ""}`}
                >
                  {done ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-light-success dark:text-dark-success" />
                  ) : (
                    <Circle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span className={done ? "line-through" : ""}>{label}</span>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            No checklist items.
          </p>
        )}
      </div>
    </section>
  );
}
