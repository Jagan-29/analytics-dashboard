import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900 px-4">
    <h1 className="text-6xl font-bold text-primary-600">404</h1>
    <p className="text-slate-600 dark:text-slate-300 mt-2 mb-6">Page not found</p>
    <Link to="/dashboard" className="btn-primary">Go to Dashboard</Link>
  </div>
);

export default NotFound;
