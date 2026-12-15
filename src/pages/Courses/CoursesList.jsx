import { useEffect, useState } from 'react';
import { getCourses, addCourse, updateCourse, deleteCourse } from '../../api/coursesApi';
import { getTasks, deleteTask } from '../../api/tasksApi';
import { useAppContext } from '../../context/AppContext';
import Loader from '../../components/Loader';
import ErrorMessage from '../../components/ErrorMessage';
import EmptyState from '../../components/EmptyState';
import ConfirmModal from '../../components/ConfirmModal';
import CourseModal from './components/CourseModal';
import CourseCard from './components/CourseCard';
import CoursesToolbar from './components/CoursesToolbar';
import './courses.css';

export default function CoursesList() {
  const { triggerRefresh } = useAppContext(); // updates the sidebar
  const [courses, setCourses] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null);   // null = closed, {} = add, course = edit
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    Promise.all([getCourses(), getTasks()])
      .then(([c, t]) => { setCourses(c.data); setTasks(t.data); })
      .catch(() => setError('Could not load courses. Is the API running?'))
      .finally(() => setLoading(false));
  }, []);

  async function save(form) {
    if (form.id) {
      const { data } = await updateCourse(form.id, form);
      setCourses(courses.map((c) => (c.id === data.id ? data : c)));
    } else {
      const { data } = await addCourse(form);
      setCourses([...courses, data]);
    }
  }

  async function remove() {
    try {
      // delete the course's tasks first, then the course
      for (const task of tasks.filter((t) => t.courseId === deleting.id)) await deleteTask(task.id);
      await deleteCourse(deleting.id);
      setTasks(tasks.filter((t) => t.courseId !== deleting.id));
      triggerRefresh();
      setCourses(courses.filter((c) => c.id !== deleting.id));
    } catch {
      setError('Could not delete the course.');
    }
    setDeleting(null);
  }

  const shown = courses.filter((c) =>
    `${c.name} ${c.code} ${c.instructor}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  if (loading) return <Loader />;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <CoursesToolbar count={shown.length} query={query} onSearch={setQuery} onAdd={() => setEditing({})} />

      {error && <ErrorMessage message={error} />}
      {!error && shown.length === 0 && <EmptyState title="No matching courses" />}

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shown.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            tasks={tasks.filter((t) => t.courseId === course.id)}
            onEdit={() => setEditing(course)}
            onDelete={() => setDeleting(course)}
          />
        ))}
      </section>

      {editing && <CourseModal course={editing.id ? editing : null} onSave={save} onClose={() => setEditing(null)} />}
      {deleting && <ConfirmModal isOpen title="Delete Course?" message={`Delete ${deleting.name}? Associated tasks will also be removed.`} onConfirm={remove} onCancel={() => setDeleting(null)} />}
    </div>
  );
}
