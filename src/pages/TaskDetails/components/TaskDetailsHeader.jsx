import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import StatusBadge from "../../../components/StatusBadge";

export default function TaskDetailsHeader({ status }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Link
        to="/tasks"
        className="inline-flex items-center gap-2 text-body-sm font-medium text-light-on-surface-variant hover:text-light-primary dark:text-dark-on-surface-variant dark:hover:text-dark-primary"
      >
        <ArrowLeft className="h-4 w-4" /> Back to My Tasks
      </Link>
      <StatusBadge status={status} />
    </div>
  );
}
