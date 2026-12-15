import { useState } from "react";
import { addTask } from "../../api/tasksApi";

export default function AddTaskForm({ courses, onTaskCreated, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [courseId, setCourseId] = useState(courses[0]?.id || "1");
  const [dueDate, setDueDate] = useState("2026-12-20");
  const [priority, setPriority] = useState("Medium");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;

    const res = await addTask({
      title: title.trim(),
      description: description.trim(),
      courseId,
      dueDate,
      priority,
      status: "To Do",
    });

    onTaskCreated(res.data);
    setTitle("");
    setDescription("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-3"
    >
      <input
        type="text"
        required
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="px-3 py-2 rounded border text-sm bg-slate-50 dark:bg-slate-900"
      />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="px-3 py-2 rounded border text-sm bg-slate-50 dark:bg-slate-900"
      />

      <select
        value={courseId}
        onChange={(e) => setCourseId(e.target.value)}
        className="px-3 py-2 rounded border text-sm bg-slate-50 dark:bg-slate-900"
      >
        {courses.map((c) => (
          <option key={c.id} value={c.id}>
            {c.code}
          </option>
        ))}
      </select>

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        className="px-3 py-2 rounded border text-sm bg-slate-50 dark:bg-slate-900"
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="px-3 py-2 rounded border text-sm bg-slate-50 dark:bg-slate-900"
      >
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <div className="flex gap-2">
        <button
          type="submit"
          className="px-3 py-2 rounded bg-emerald-600 text-white text-sm"
        >
          Save
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-3 py-2 rounded border text-sm"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
