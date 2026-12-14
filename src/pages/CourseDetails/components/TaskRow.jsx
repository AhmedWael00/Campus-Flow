import { Link } from 'react-router-dom';
import { Calendar, Eye } from 'lucide-react';
import PriorityBadge from '../../../components/PriorityBadge';

export default function TaskRow({ task, onStatusChange }) {
  return (
          <div className="px-6 py-4 border-b last:border-0 cf-line flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <Link to={`/tasks/${task.id}`} className="text-title-sm font-semibold block hover:text-light-primary">{task.title}</Link>
              <span className="cf-muted text-body-sm flex items-center gap-1.5">
                <Calendar size={14} />Due {new Date(`${task.dueDate}T00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <PriorityBadge priority={task.priority} />
              <select aria-label={`Status for ${task.title}`} className="cf-input !w-auto !py-1.5 !text-label-md" value={task.status} onChange={(e) => onStatusChange(task.id, e.target.value)}>
                <option>To Do</option><option>In Progress</option><option>Completed</option>
              </select>
              <Link to={`/tasks/${task.id}`} className="cf-icon" aria-label="View task"><Eye size={16} /></Link>
            </div>
          </div>
  );
}
