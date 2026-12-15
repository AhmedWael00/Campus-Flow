import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center gap-3">
      <p className="text-7xl font-bold text-light-primary dark:text-dark-primary">404</p>
      <h1 className="text-headline-lg font-semibold">Page not found</h1>
      <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link to="/" className="cursor-pointer transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 motion-reduce:transform-none mt-2 px-4 py-2 rounded bg-light-primary text-white text-label-lg font-medium hover:opacity-90">
        Back to Dashboard
      </Link>
    </div>
  );
}