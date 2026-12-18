// Filter bar for searching, filtering, sorting, and resetting tasks
export default function TaskFilters({
  search,
  setSearch,
  status,
  setStatus,
  priority,
  setPriority,
  courseId,
  setCourseId,
  sortBy,
  setSortBy,
  courses,
  showingCount,
  onReset,
}) {
  const inputCls =
    "px-3 py-2 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100";

  return (
    <section className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md p-4 space-y-3">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tasks by title..."
          className={`lg:col-span-4 ${inputCls}`}
        />

        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <select value={status} onChange={(e) => setStatus(e.target.value)} className={inputCls}>
            <option value="all">Status: All</option>
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <select value={priority} onChange={(e) => setPriority(e.target.value)} className={inputCls}>
            <option value="all">Priority: All</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <select value={courseId} onChange={(e) => setCourseId(e.target.value)} className={inputCls}>
            <option value="all">Course: All</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.code || c.name}
              </option>
            ))}
          </select>

          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={inputCls}>
            <option value="dueDate">Sort: Due Date</option>
            <option value="priority">Sort: Priority</option>
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-slate-500">Showing {showingCount} tasks</span>
        <button type="button" onClick={onReset} className="text-blue-600 font-medium hover:underline">
          Reset Filters
        </button>
      </div>
    </section>
  );
}
