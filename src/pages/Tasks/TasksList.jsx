import { useEffect, useState } from "react";
import { getTasks, addTask, patchTask, deleteTask } from "../../api/tasksApi";
import { getCourses } from "../../api/coursesApi";
import TaskFilters from "./TaskFilters";
import TaskCard from "./TaskCard";

const PRIORITY_RANK = { High: 1, Medium: 2, Low: 3 };
const COLUMNS = ["To Do", "In Progress", "Completed"];

export default function TasksList() {
  // Core data & UI states
  const [tasks, setTasks] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  // Filter, sort, and view states
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [courseId, setCourseId] = useState("all");
  const [sortBy, setSortBy] = useState("dueDate");
  const [view, setView] = useState("list");

  // Modal & form states
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [taskCourseId, setTaskCourseId] = useState("");
  const [taskPriority, setTaskPriority] = useState("Medium");
  const [taskStatus, setTaskStatus] = useState("To Do");
  const [dueDate, setDueDate] = useState("2026-12-20");

  // Load tasks and courses from json-server
  async function loadAll() {
    setLoading(true);
    setErrorMsg("");
    try {
      const [tRes, cRes] = await Promise.all([getTasks(), getCourses()]);
      setTasks(Array.isArray(tRes.data) ? tRes.data : []);
      setCourses(Array.isArray(cRes.data) ? cRes.data : []);
    } catch {
      setErrorMsg("Failed to connect to json-server. Make sure npm run server is running.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  function openAdd() {
    setEditingTask(null);
    setTitle("");
    setDescription("");
    setTaskCourseId(String(courses[0]?.id ?? ""));
    setTaskPriority("Medium");
    setTaskStatus("To Do");
    setDueDate("2026-12-20");
    setFormOpen(true);
  }

  function openEdit(task) {
    setEditingTask(task);
    setTitle(task.title || "");
    setDescription(task.description || "");
    setTaskCourseId(String(task.courseId ?? courses[0]?.id ?? ""));
    setTaskPriority(task.priority || "Medium");
    setTaskStatus(task.status || "To Do");
    setDueDate(task.dueDate || "2026-12-20");
    setFormOpen(true);
  }

  // Create a new task or update an existing one
  async function handleSave(e) {
    e.preventDefault();
    if (!title.trim()) return;

    const payload = {
      title: title.trim(),
      description: description.trim(),
      courseId: taskCourseId || courses[0]?.id || "1",
      priority: taskPriority,
      status: taskStatus,
      dueDate,
    };

    if (editingTask) {
      const res = await patchTask(editingTask.id, payload);
      const updated = res?.data?.id ? res.data : { ...editingTask, ...payload };
      setTasks((prev) => prev.map((t) => (String(t.id) === String(editingTask.id) ? updated : t)));
    } else {
      const res = await addTask(payload);
      const created = res?.data?.id ? res.data : { ...payload, id: String(Date.now()) };
      setTasks((prev) => [...prev, created]);
    }

    setFormOpen(false);
  }

  // Delete the selected task
  async function handleDelete() {
    if (!deletingTask) return;
    await deleteTask(deletingTask.id);
    setTasks((prev) => prev.filter((t) => String(t.id) !== String(deletingTask.id)));
    setDeletingTask(null);
  }

  function getCourseCode(id) {
    const found = courses.find((c) => String(c.id) === String(id));
    return found ? found.code || found.name : id || "CS";
  }

  const todoCount = tasks.filter((t) => t.status === "To Do").length;
  const progressCount = tasks.filter((t) => t.status === "In Progress").length;
  const doneCount = tasks.filter((t) => t.status === "Completed").length;

  // Apply search, filters, and sorting
  const filteredTasks = tasks
    .filter((t) => {
      const okTitle = (t.title || "").toLowerCase().includes(search.toLowerCase());
      const okStatus = status === "all" || t.status === status;
      const okPriority = priority === "all" || t.priority === priority;
      const okCourse = courseId === "all" || String(t.courseId) === String(courseId);
      return okTitle && okStatus && okPriority && okCourse;
    })
    .sort((a, b) => {
      if (sortBy === "priority") {
        return (PRIORITY_RANK[a.priority] || 9) - (PRIORITY_RANK[b.priority] || 9);
      }
      return String(a.dueDate || "").localeCompare(String(b.dueDate || ""));
    });

  if (loading) return <p className="p-4">Loading tasks...</p>;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header & view switcher */}
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">My Tasks</h1>
          <p className="text-sm text-slate-500">
            {tasks.length} total · {todoCount} To Do · {progressCount} In Progress · {doneCount} Completed
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex p-1 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setView("list")}
              className={`px-3 py-1.5 rounded text-xs font-medium ${
                view === "list" ? "bg-white dark:bg-slate-900 shadow-sm" : ""
              }`}
            >
              List
            </button>
            <button
              type="button"
              onClick={() => setView("kanban")}
              className={`px-3 py-1.5 rounded text-xs font-medium ${
                view === "kanban" ? "bg-white dark:bg-slate-900 shadow-sm" : ""
              }`}
            >
              Kanban
            </button>
          </div>

          <button
            type="button"
            onClick={openAdd}
            className="px-4 py-2 rounded bg-blue-600 text-white text-sm font-medium"
          >
            + Add New Task
          </button>
        </div>
      </section>

      {errorMsg && (
        <div className="p-3 rounded border border-red-300 bg-red-50 text-red-700 text-sm">
          {errorMsg}
        </div>
      )}

      <TaskFilters
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        priority={priority}
        setPriority={setPriority}
        courseId={courseId}
        setCourseId={setCourseId}
        sortBy={sortBy}
        setSortBy={setSortBy}
        courses={courses}
        showingCount={filteredTasks.length}
        onReset={() => {
          setSearch("");
          setStatus("all");
          setPriority("all");
          setCourseId("all");
          setSortBy("dueDate");
        }}
      />

      {/* List or Kanban view */}
      {filteredTasks.length === 0 ? (
        <p className="text-center py-8 text-slate-500">No tasks found.</p>
      ) : view === "list" ? (
        <section className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md divide-y divide-slate-200 dark:divide-slate-700 overflow-hidden">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              courseCode={getCourseCode(task.courseId)}
              onEdit={openEdit}
              onDelete={setDeletingTask}
            />
          ))}
        </section>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COLUMNS.map((col) => {
            const items = filteredTasks.filter((t) => t.status === col);
            return (
              <div
                key={col}
                className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-md p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700">
                    {col}
                  </span>
                  <span className="text-xs text-slate-500">{items.length}</span>
                </div>
                {items.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    courseCode={getCourseCode(task.courseId)}
                    onEdit={openEdit}
                    onDelete={setDeletingTask}
                    kanban
                  />
                ))}
              </div>
            );
          })}
        </section>
      )}

      {/* Add / Edit modal */}
      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50">
          <form
            onSubmit={handleSave}
            className="w-full max-w-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md p-6 space-y-4"
          >
            <h2 className="text-lg font-semibold">{editingTask ? "Edit Task" : "Add New Task"}</h2>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task title"
              className="w-full px-3 py-2 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
            />
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description"
              className="w-full px-3 py-2 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={taskCourseId}
                onChange={(e) => setTaskCourseId(e.target.value)}
                className="px-3 py-2 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code || c.name}
                  </option>
                ))}
              </select>
              <input
                type="date"
                required
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="px-3 py-2 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
              />
              <select
                value={taskPriority}
                onChange={(e) => setTaskPriority(e.target.value)}
                className="px-3 py-2 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
              <select
                value={taskStatus}
                onChange={(e) => setTaskStatus(e.target.value)}
                className="px-3 py-2 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
              >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setFormOpen(false)} className="px-4 py-2 rounded border text-sm">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white text-sm font-medium">
                Save Task
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete confirmation modal */}
      {deletingTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50">
          <div className="w-full max-w-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md p-6 space-y-4">
            <h2 className="text-lg font-semibold">Delete Task?</h2>
            <p className="text-sm text-slate-500">
              Delete <span className="font-semibold">{deletingTask.title}</span>?
            </p>
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setDeletingTask(null)} className="px-4 py-2 rounded border text-sm">
                Cancel
              </button>
              <button type="button" onClick={handleDelete} className="px-4 py-2 rounded bg-red-600 text-white text-sm font-medium">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
