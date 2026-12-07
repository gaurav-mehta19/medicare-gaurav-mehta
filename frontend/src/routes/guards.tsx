import { ShieldAlert } from 'lucide-react';
import { Link, Navigate, Outlet, useLocation } from 'react-router';
import { buttonClass, EmptyState, PageLoader } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import type { Role } from '@/types';

export const RequireAuth = () => {
  const { status, signedOut } = useAuth();
  const location = useLocation();

  if (status === 'loading') return <PageLoader label="Restoring your session" />;
  if (status === 'anonymous') {
    const state = signedOut ? undefined : { from: location.pathname + location.search };
    return <Navigate to="/login" replace state={state} />;
  }
  return <Outlet />;
};

export const GuestOnly = () => {
  const { status } = useAuth();
  const location = useLocation();
  const destination = (location.state as { from?: string } | null)?.from ?? '/dashboard';

  if (status === 'loading') return <PageLoader label="Restoring your session" />;
  if (status === 'authenticated') return <Navigate to={destination} replace />;
  return <Outlet />;
};

export const RequireRole = ({ roles }: { roles: Role[] }) => {
  const { user } = useAuth();
  if (user && roles.includes(user.role)) return <Outlet />;
  return (
    <EmptyState
      icon={ShieldAlert}
      title="You do not have access to this page"
      description="This area is restricted to another role. If you think this is a mistake, contact the hospital admin."
      action={
        <Link to="/dashboard" className={buttonClass()}>
          Back to dashboard
        </Link>
      }
      className="min-h-[60vh]"
    />
  );
};
