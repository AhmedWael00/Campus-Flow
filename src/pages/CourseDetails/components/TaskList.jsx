import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import EmptyState from '../../../components/EmptyState';
import TaskRow from './TaskRow';

export default function TaskList({ course, tasks, onStatusChange }) {
  return (
      <section className="cf-card overflow-hidden">
        <div className="px-6 py-5 border-b cf-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-title-lg font-semibold">Associated Tasks</h2>
            <p className="cf-muted text-body-sm">{tasks.length} tasks assigned to {course.code}</p>
          </div>
          <Link to={`/tasks?courseId=${course.id}`} className="cf-primary self-start"><Plus size={16} /> Add Task to This Course</Link>
        </div>
        {tasks.length === 0 && <EmptyState title="No tasks for this course yet" />}
        {tasks.map((task) => (
          <TaskRow key={task.id} task={task} onStatusChange={onStatusChange} />
        ))}
      </section>
  );
}
