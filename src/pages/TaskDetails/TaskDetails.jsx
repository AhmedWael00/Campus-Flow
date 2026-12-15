import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { deleteTask, getTask, patchTask, updateTask } from "../../api/tasksApi";
import { getCourse } from "../../api/coursesApi";
import ConfirmModal from "../../components/ConfirmModal";
import ErrorMessage from "../../components/ErrorMessage";
import Loader from "../../components/Loader";
import { useAppContext } from "../../context/AppContext";
import TaskDetailsHeader from "./components/TaskDetailsHeader";
import TaskContentCard from "./components/TaskContentCard";
import TaskEditForm from "./components/TaskEditForm";
import TaskMetadataCard from "./components/TaskMetadataCard";

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { triggerRefresh } = useAppContext();
  const [task, setTask] = useState(null);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const cancelDeleteRef = useRef(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "Medium",
  });

  const loadTask = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      const { data } = await getTask(id);
      setTask(data);
      setForm({
        title: data.title || "",
        description: data.description || "",
        dueDate: data.dueDate || "",
        priority: data.priority || "Medium",
      });

      if (data.courseId) {
        try {
          const response = await getCourse(data.courseId);
          setCourse(response.data);
        } catch {
          setCourse(null);
        }
      } else {
        setCourse(null);
      }
    } catch {
      setLoadError("We couldn't load this task. Check the connection and try again.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadTask();
  }, [loadTask]);

  useEffect(() => {
    if (deleteOpen) cancelDeleteRef.current?.focus();
  }, [deleteOpen]);

  const changeStatus = async (status) => {
    if (status === task.status) return;
    setSaving(true);
    setActionError("");
    try {
      const { data } = await patchTask(id, { status });
      setTask((current) => ({ ...current, ...data, status }));
      triggerRefresh();
    } catch {
      setActionError("Status wasn't saved. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const saveTask = async (event) => {
    event.preventDefault();
    setSaving(true);
    setActionError("");
    try {
      const { data } = await updateTask(id, { ...task, ...form });
      setTask(data);
      setEditing(false);
      triggerRefresh();
    } catch {
      setActionError("Task changes weren't saved. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    setSaving(true);
    setActionError("");
    try {
      await deleteTask(id);
      triggerRefresh();
      navigate("/tasks", { replace: true });
    } catch {
      setActionError("Task wasn't deleted. Please try again.");
      setDeleteOpen(false);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader text="Loading task details..." />;
  if (loadError) return <ErrorMessage message={loadError} onRetry={loadTask} />;
  if (!task) return null;

  return (
    <div className="space-y-6">
      <TaskDetailsHeader status={task.status} />

      {actionError && (
        <p role="alert" className="rounded border border-light-error/30 bg-light-error-container px-4 py-3 text-body-sm text-light-on-error-container dark:border-dark-error/30 dark:bg-dark-error-container dark:text-dark-on-error-container">
          {actionError}
        </p>
      )}

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {editing ? (
          <TaskEditForm
            form={form}
            setForm={setForm}
            saving={saving}
            onSubmit={saveTask}
            onCancel={() => setEditing(false)}
          />
        ) : (
          <TaskContentCard
            task={task}
            course={course}
            onEdit={() => setEditing(true)}
            onDelete={() => setDeleteOpen(true)}
          />
        )}

        <TaskMetadataCard
          task={task}
          course={course}
          saving={saving}
          onStatusChange={changeStatus}
        />
      </div>

      <ConfirmModal
        isOpen={deleteOpen}
        title="Delete task?"
        message={`Are you sure you want to delete “${task.title}”? This action cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteOpen(false)}
        cancelButtonRef={cancelDeleteRef}
      />
    </div>
  );
}
