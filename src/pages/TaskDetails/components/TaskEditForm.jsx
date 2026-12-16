import { Save, X } from "lucide-react";

export default function TaskEditForm({
  form,
  setForm,
  saving,
  onSubmit,
  onCancel,
}) {
  const updateField = (field) => (event) =>
    setForm((current) => ({ ...current, [field]: event.target.value }));

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-6 rounded-md border border-light-outline-variant bg-light-surface p-6 shadow-sm dark:border-dark-outline-variant dark:bg-dark-surface sm:p-8 lg:col-span-8"
    >
      <div className="flex items-center justify-between gap-3 border-b border-light-outline-variant pb-4 dark:border-dark-outline-variant">
        <h1 className="text-headline-lg font-semibold">Edit task</h1>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Cancel editing"
          className="rounded p-2 text-light-on-surface-variant hover:bg-light-surface-container dark:text-dark-on-surface-variant dark:hover:bg-dark-surface-container"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <label className="block space-y-1.5">
        <span className="text-label-md font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Task title
        </span>
        <input
          required
          value={form.title}
          onChange={updateField("title")}
          className="w-full rounded border border-light-outline-variant bg-light-surface-container-low px-3 py-2 text-body-md dark:border-dark-outline-variant dark:bg-dark-surface-container-low"
        />
      </label>

      <label className="block space-y-1.5">
        <span className="text-label-md font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Description
        </span>
        <textarea
          rows={5}
          value={form.description}
          onChange={updateField("description")}
          className="w-full resize-y rounded border border-light-outline-variant bg-light-surface-container-low px-3 py-2 text-body-md dark:border-dark-outline-variant dark:bg-dark-surface-container-low"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="text-label-md font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Due date
          </span>
          <input
            type="date"
            value={form.dueDate}
            onChange={updateField("dueDate")}
            className="w-full rounded border border-light-outline-variant bg-light-surface-container-low px-3 py-2 text-body-md dark:border-dark-outline-variant dark:bg-dark-surface-container-low"
          />
        </label>
        <label className="block space-y-1.5">
          <span className="text-label-md font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Priority
          </span>
          <select
            value={form.priority}
            onChange={updateField("priority")}
            className="w-full rounded border border-light-outline-variant bg-light-surface-container-low px-3 py-2 text-body-md dark:border-dark-outline-variant dark:bg-dark-surface-container-low"
          >
            {["High", "Medium", "Low"].map((priority) => (
              <option key={priority}>{priority}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded border border-light-outline-variant px-4 py-2 text-label-lg font-medium hover:bg-light-surface-container dark:border-dark-outline-variant dark:hover:bg-dark-surface-container"
        >
          Cancel
        </button>
        <button
          disabled={saving}
          className="inline-flex items-center gap-2 rounded bg-light-primary px-4 py-2 text-label-lg font-medium text-light-on-primary hover:opacity-90 disabled:opacity-60 dark:bg-dark-primary dark:text-dark-background"
        >
          <Save className="h-4 w-4" />
          {saving ? "Saving..." : "Save changes"}
        </button>
      </div>
    </form>
  );
}
