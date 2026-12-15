import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getCourse, updateCourse, deleteCourse } from '../../api/coursesApi';
import { getTasks, patchTask, deleteTask } from '../../api/tasksApi';
import { useAppContext } from '../../context/AppContext';
import Loader from '../../components/Loader';
import ErrorMessage from '../../components/ErrorMessage';
import ConfirmModal from '../../components/ConfirmModal';
import CourseModal from '../Courses/components/CourseModal';
import CourseHero from './components/CourseHero';
import TaskList from './components/TaskList';
import '../Courses/courses.css';

export default function CourseDetails() {
  const { id } = useParams();
  const { triggerRefresh } = useAppContext();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    Promise.all([getCourse(id), getTasks()])
      .then(([c, t]) => {
        setCourse(c.data);
        setTasks(t.data.filter((task) => task.courseId === id)); // this course only
      })
      .catch(() => setError('Could not load this course.'))
      .finally(() => setLoading(false));
  }, [id]);

  async function save(form) {
    const { data } = await updateCourse(id, form);
    setCourse(data);
  }

  async function remove() {
    try {
      for (const task of tasks) await deleteTask(task.id);
      await deleteCourse(id);
      triggerRefresh();
      navigate('/courses');
    } catch {
      setError('Could not delete the course.');
      setIsDeleting(false);
    }
  }

  async function changeStatus(taskId, status) {
    try {
      const { data } = await patchTask(taskId, { status, updatedAt: new Date().toISOString() });
      triggerRefresh();
      setTasks(tasks.map((t) => (t.id === taskId ? data : t)));
      setError('');
    } catch {
      setError('Could not update the task status.');
    }
  }

  if (loading) return <Loader />;
  if (!course) return <ErrorMessage message={error} />;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {error && <ErrorMessage message={error} />}

      <CourseHero course={course} tasks={tasks} onEdit={() => setIsEditing(true)} onDelete={() => setIsDeleting(true)} />

      <TaskList course={course} tasks={tasks} onStatusChange={changeStatus} />

      {isEditing && <CourseModal course={course} onSave={save} onClose={() => setIsEditing(false)} />}
      {isDeleting && <ConfirmModal isOpen title="Delete Course?" message={`Delete ${course.name}? Associated tasks will also be removed.`} onConfirm={remove} onCancel={() => setIsDeleting(false)} />}
    </div>
  );
}
