import { LogOut, Menu, Plus, ShoppingCart, X } from 'lucide-react';
import { Suspense, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router';
import { toast } from 'sonner';
import { Avatar, Button, PageLoader } from '@/components/ui';
import { useAuth, useCurrentUser } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { cn } from '@/lib/cn';
import { ROLE_LABELS } from '@/lib/constants';
import { NAVIGATION } from './navigation';
import { NotificationBell } from './NotificationBell';

const Brand = () => (
  <Link to="/dashboard" className="flex items-center gap-2.5 px-2">
    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white">
      <Plus className="h-5 w-5" strokeWidth={3} />
    </span>
    <span className="text-lg font-bold tracking-tight text-white">MediCare</span>
  </Link>
);

const Sidebar = ({ onNavigate }: { onNavigate?: () => void }) => {
  const user = useCurrentUser();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const signOut = async () => {
    await logout();
    toast.success('Signed out successfully');
    navigate('/login', { replace: true });
  };

  return (
    <div className="flex h-full flex-col bg-navy-900 px-3 py-5">
      <Brand />
      <p className="mt-6 mb-2 px-3 text-[11px] font-semibold tracking-widest text-slate-500 uppercase">{ROLE_LABELS[user.role]} menu</p>
      <nav className="flex-1 space-y-1 overflow-y-auto" aria-label="Main">
        {NAVIGATION[user.role].map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                isActive ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-300 hover:bg-white/5 hover:text-white',
              )
            }
          >
            <item.icon className="h-4.5 w-4.5 shrink-0" aria-hidden />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-4 rounded-xl bg-white/5 p-3">
        <div className="flex items-center gap-3">
          <Avatar name={user.name} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">{user.name}</p>
            <p className="truncate text-xs text-slate-400">{user.email}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={signOut}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign out
        </button>
      </div>
    </div>
  );
};

const CartShortcut = () => {
  const { totalItems } = useCart();
  return (
    <Link to="/pharmacy?cart=open" aria-label={`Cart with ${totalItems} items`} className="relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100">
      <ShoppingCart className="h-5 w-5" />
      {totalItems > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white ring-2 ring-white">
          {totalItems}
        </span>
      )}
    </Link>
  );
};

export const AppLayout = () => {
  const user = useCurrentUser();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => setMobileOpen(false), [location.pathname]);

  return (
    <div className="min-h-screen lg:pl-64">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
        <Sidebar />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 animate-fade-in bg-navy-950/60" onClick={() => setMobileOpen(false)} aria-hidden />
          <aside className="relative h-full w-72 max-w-[85vw] shadow-2xl">
            <Sidebar onNavigate={() => setMobileOpen(false)} />
            <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)} aria-label="Close menu" className="absolute top-4 right-3 text-white hover:bg-white/10 hover:text-white">
              <X className="h-5 w-5" />
            </Button>
          </aside>
        </div>
      )}

      <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </Button>
          <p className="hidden text-sm text-slate-500 sm:block">
            Signed in as <span className="font-semibold text-slate-800">{ROLE_LABELS[user.role]}</span>
          </p>
          <span className="text-base font-bold text-brand-800 sm:hidden">MediCare</span>
        </div>
        <div className="flex items-center gap-1.5">
          {user.role === 'PATIENT' && <CartShortcut />}
          <NotificationBell />
          <Link to="/profile" className="ml-1 flex items-center gap-2 rounded-full py-1 pr-1 pl-1 hover:bg-slate-100 sm:pr-3" aria-label="Open profile">
            <Avatar name={user.name} size="sm" />
            <span className="hidden max-w-36 truncate text-sm font-semibold text-slate-800 sm:block">{user.name}</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
};
