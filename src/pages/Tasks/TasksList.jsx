import { useEffect, useState } from "react";
import { getTasks, patchTask, deleteTask } from "../../api/tasksApi";
import { getCourses } from "../../api/coursesApi";
import TaskFilters from "./TaskFilters";
import AddTaskForm from "./AddTaskForm";
import TaskCard from "./TaskCard";

const priorityOrder = { High: 1, Medium: 2, Low: 3 };

export default function TasksList() {
  const [tasks, setTasks] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [courseId, setCourseId] = useState("all");
  const [sortBy, setSortBy] = useState("dueDate");
  const [view, setView] = useState("list");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const [tRes, cRes] = await Promise.all([getTasks(), getCourses()]);
        setTasks(tRes.data || []);
        setCourses(cRes.data || []);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  function getCourseCode(id) {
    const found = courses.find((c) => String(c.id) === String(id));
    return found ? found.code : id;
  }

  async function handleStatusChange(id, nextStatus) {
    const res = await patchTask(id, { status: nextStatus });
    setTasks(tasks.map((t) => (String(t.id) === String(id) ? res.data : t)));
  }

  async function handleDelete(id) {
    await deleteTask(id);
    setTasks(tasks.filter((t) => String(t.id) !== String(id)));
  }

  function resetFilters() {
    setSearch("");
    setStatus("all");
    setPriority("all");
    setCourseId("all");
    setSortBy("dueDate");
  }

  const visibleTasks = tasks
    .filter((t) => {
      const matchTitle = (t.title || "").toLowerCase().includes(search.toLowerCase());
      const matchStatus = status === "all" || t.status === status;
      const matchPriority = priority === "all" || t.priority === priority;
      const matchCourse = courseId === "all" || String(t.courseId) === String(courseId);
      return matchTitle && matchStatus && matchPriority && matchCourse;
    })
    .sort((a, b) => {
      if (sortBy === "priority") {
        return (priorityOrder[a.priority] || 9) - (priorityOrder[b.priority] || 9);
      }
      return String(a.dueDate || "").localeCompare(String(b.dueDate || ""));
    });

  if (loading) return <p className="p-4">Loading tasks...</p>;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">My Tasks</h1>
          <p className="text-sm text-slate-500">
            Total: {tasks.length} | Showing: {visibleTasks.length}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setView("list")}
            className={`px-3 py-1.5 rounded border text-sm ${
              view === "list" ? "bg-blue-600 text-white" : ""
            }`}
          >
            List
          </button>
          <button
            type="button"
            onClick={() => setView("kanban")}
            className={`px-3 py-1.5 rounded border text-sm ${
              view === "kanban" ? "bg-blue-600 text-white" : ""
            }`}
          >
            Kanban
          </button>
          <button
            type="button"
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-1.5 rounded bg-blue-600 text-white text-sm"
          >
            + Add Task
          </button>
        </div>
      </div>

      {showForm && (
        <AddTaskForm
          courses={courses}
          onTaskCreated={(created) => {
            setTasks([...tasks, created]);
            setShowForm(false);
          }}
          onCancel={() => setShowForm(false)}
        />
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
        onReset={resetFilters}
      />

      {visibleTasks.length === 0 ? (
        <p className="text-center py-8 text-slate-500">No tasks found.</p>
      ) : view === "list" ? (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 divide-y divide-slate-200 dark:divide-slate-700">
          {visibleTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              courseCode={getCourseCode(task.courseId)}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {["To Do", "In Progress", "Completed"].map((col) => (
            <div
              key={col}
              className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3"
            >
              <h2 className="font-semibold text-sm">{col}</h2>
              {visibleTasks
                .filter((t) => t.status === col)
                .map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    courseCode={getCourseCode(task.courseId)}
                    onStatusChange={handleStatusChange}
                    onDelete={handleDelete}
                    isKanban
                  />
                ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
