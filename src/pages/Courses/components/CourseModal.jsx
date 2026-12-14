import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

const empty = { name: '', code: '', instructor: '', description: '' };

// Used for both Add (no course) and Edit (course given)
export default function CourseModal({ course, onSave, onClose }) {
  const [form, setForm] = useState(course || empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const nameRef = useRef(null);

  useEffect(() => { nameRef.current.focus(); }, []); // auto focus

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(form);
      onClose();
    } catch {
      setError('Could not save the course. Try again.');
      setSaving(false);
    }
  }

  const field = (name, label, props) => (
    <label className="block space-y-1.5 text-label-md font-medium">
      <span>{label}</span>
      <input className="cf-input" name={name} value={form[name]} onChange={change} required {...props} />
    </label>
  );

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 text-light-on-surface dark:text-dark-on-surface">
      <div className="cf-card w-full max-w-lg shadow-xl" role="dialog" aria-modal="true">
        <div className="px-6 py-4 border-b cf-line flex justify-between items-center">
          <h2 className="text-title-lg font-semibold">{course ? 'Edit Course' : 'Add New Course'}</h2>
          <button className="cf-icon" onClick={onClose} aria-label="Close"><X size={16} /></button>
        </div>
        <form onSubmit={submit} className="p-6 space-y-4">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">{field('name', 'Course Name *', { ref: nameRef })}</div>
            {field('code', 'Course Code *')}
          </div>
          {field('instructor', 'Instructor *')}
          <label className="block space-y-1.5 text-label-md font-medium">
            <span>Description</span>
            <textarea className="cf-input" rows="3" name="description" value={form.description} onChange={change} />
          </label>
          {error && <p className="text-body-sm text-light-error">{error}</p>}
          <div className="pt-3 border-t cf-line flex justify-end gap-3">
            <button type="button" className="cf-btn" onClick={onClose}>Cancel</button>
            <button className="cf-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Course'}</button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
