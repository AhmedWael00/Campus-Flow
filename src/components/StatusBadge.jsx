export default function StatusBadge({ status }) {
  const styles = {
    Completed:
      "bg-light-success-container dark:bg-dark-success-container text-light-on-success-container dark:text-dark-on-success-container",
    "In Progress":
      "bg-light-primary-tint dark:bg-dark-primary-tint text-light-on-primary-tint dark:text-dark-on-primary-tint",
    "To Do":
      "bg-light-surface-container dark:bg-dark-surface-container text-light-on-secondary-container dark:text-dark-on-secondary-container",
  };

  return (
    <span
      className={`px-2.5 py-1 rounded-full text-label-md font-medium shrink-0 ${styles[status] || styles["To Do"]}`}
    >
      {status}
    </span>
  );
}
