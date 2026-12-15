export default function PriorityBadge({ priority }) {
  const styles = {
    High: "bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container",
    Medium:
      "bg-light-warning-container dark:bg-dark-warning-container text-light-on-warning-container dark:text-dark-on-warning-container",
    Low: "bg-light-success-container dark:bg-dark-success-container text-light-on-success-container dark:text-dark-on-success-container",
  };

  return (
    <span
      className={`px-2.5 py-1 rounded-full text-label-md font-medium shrink-0 ${styles[priority] || styles.Medium}`}
    >
      {priority}
    </span>
  );
}
