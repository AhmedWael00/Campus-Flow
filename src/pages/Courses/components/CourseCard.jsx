import { Link } from 'react-router-dom';
import { Pencil, Trash2, User } from 'lucide-react';
import ProgressBar from './ProgressBar';

export default function CourseCard({ course, tasks, onEdit, onDelete }) {
  const done = tasks.filter((t) => t.status === 'Completed').length;
  const progress = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  return (
    <article className="cf-card p-6 flex flex-col justify-between gap-5">
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="cf-code">{course.code}</span>
          <div className="flex gap-1">
            <button className="cf-icon" aria-label="Edit" onClick={onEdit}><Pencil size={16} /></button>
            <button className="cf-icon" aria-label="Delete" onClick={onDelete}><Trash2 size={16} /></button>
          </div>
        </div>
        <div className="space-y-1.5">
          <h2 className="text-title-lg font-semibold">{course.name}</h2>
          <p className="cf-muted text-body-sm flex items-center gap-1.5"><User size={14} />{course.instructor}</p>
          <p className="cf-muted text-body-sm line-clamp-2">{course.description}</p>
        </div>
        <div className="space-y-1.5">
          <div className="flex justify-between text-label-md font-medium"><span className="cf-muted">Course Progress</span><span>{progress}%</span></div>
          <ProgressBar value={progress} />
        </div>
      </div>
      <div className="pt-4 border-t cf-line flex justify-between items-center">
        <span className="cf-muted text-label-md font-medium">{tasks.length} Tasks</span>
        <Link to={`/courses/${course.id}`} className="text-label-lg text-light-primary dark:text-dark-primary hover:underline">View Details →</Link>
      </div>
    </article>
  );
}
