import { Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from './Button';

export default function ProtectedRoute({ children, requireAdmin = false }) {
  const { isAuthenticated, isAdmin, currentUser } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location.pathname,
          authMessage: 'Please sign in with an authorized account to access that page.',
        }}
      />
    );
  }

  if (requireAdmin && !isAdmin) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-20 sm:px-6">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-amber-50 text-[#C5A46D]">
            <ShieldAlert className="h-7 w-7" aria-hidden="true" />
          </div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#C5A46D] uppercase">
            Restricted Access
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-[#111827]">
            Administrator Privileges Required
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">
            You are currently signed in as <span className="font-semibold text-[#111827]">{currentUser?.name}</span> ({currentUser?.role}).
            The Showroom Management Dashboard is reserved strictly for administrators.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button to="/" variant="dark">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Return to Showroom
            </Button>
            <Button to="/login" variant="outline-dark">
              Switch Account
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return children;
}

