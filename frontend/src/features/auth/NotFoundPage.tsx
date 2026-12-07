import { Compass } from 'lucide-react';
import { Link } from 'react-router';
import { buttonClass } from '@/components/ui';

const NotFoundPage = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-center">
    <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
      <Compass className="h-8 w-8" />
    </span>
    <p className="mt-6 text-sm font-semibold tracking-widest text-brand-700 uppercase">404</p>
    <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Page not found</h1>
    <p className="mt-2 max-w-md text-sm text-slate-500">The page you are looking for does not exist or has been moved.</p>
    <Link to="/dashboard" className={buttonClass({ size: 'lg' }) + ' mt-8'}>
      Back to dashboard
    </Link>
  </div>
);

export default NotFoundPage;
