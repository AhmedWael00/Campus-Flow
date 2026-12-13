import { createPortal } from "react-dom";

export default function ConfirmModal({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return createPortal(
    <div
      onClick={onCancel}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-6 shadow-xl space-y-4"
      >
        <h3 className="text-title-lg font-semibold">
          {title || "Confirm Delete"}
        </h3>
        <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {message ||
            "Are you sure you want to delete this item? This action cannot be undone."}
        </p>
        <div className="pt-2 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant text-label-lg font-medium hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded bg-light-error text-white text-label-lg font-medium hover:opacity-90"
          >
            Delete
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
