import { Pencil, Trash2, User } from 'lucide-react';
import ProgressBar from '../../Courses/components/ProgressBar';

export default function CourseHero({ course, tasks, onEdit, onDelete }) {
  const done = tasks.filter((t) => t.status === 'Completed').length;
  const progress = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  const stats = [['Total Tasks', tasks.length, ''], ['Completed', done, 'text-light-success'], ['Pending', tasks.length - done, 'text-light-warning']];

  return (
      <section className="cf-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="cf-code">{course.code}</span>
              <span className="cf-muted text-body-sm inline-flex items-center gap-1.5">
                <User size={16} />{course.instructor}{course.email && ` · ${course.email}`}
              </span>
            </div>
            <h1 className="text-headline-lg font-semibold">{course.name}</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="cf-btn" onClick={onEdit}><Pencil size={16} /> Edit Course</button>
            <button className="cf-btn text-light-error dark:text-dark-error" onClick={onDelete}><Trash2 size={16} /> Delete Course</button>
          </div>
        </div>
        <p className="cf-muted text-body-md max-w-3xl">{course.description}</p>
        <div className="grid md:grid-cols-4 gap-4 pt-5 border-t cf-line items-center">
          <div className="space-y-1.5">
            <div className="flex justify-between text-label-md font-medium"><span className="cf-muted">Course Progress</span><span className="text-light-primary dark:text-dark-primary">{progress}%</span></div>
            <ProgressBar value={progress} tall />
          </div>
          {stats.map(([label, value, color]) => (
            <div key={label} className="cf-soft rounded-lg border cf-line px-4 py-3 flex justify-between items-center">
              <span className="cf-muted text-body-sm">{label}</span>
              <span className={`text-title-md font-semibold ${color}`}>{value}</span>
            </div>
          ))}
        </div>
      </section>
  );
}
