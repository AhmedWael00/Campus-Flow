import { Plus, Search } from 'lucide-react';

export default function CoursesToolbar({ count, query, onSearch, onAdd }) {
  return (
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h1 className="text-headline-lg font-semibold">My Courses</h1>
          <span className="cf-code !font-sans !rounded-full">{count} Courses</span>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative sm:w-64">
            <Search size={16} className="cf-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="search" className="cf-input !pl-9" placeholder="Search courses..." value={query} onChange={(e) => onSearch(e.target.value)} />
          </div>
          <button className="cf-primary" onClick={onAdd}><Plus size={16} /> Add New Course</button>
        </div>
      </section>
  );
}
