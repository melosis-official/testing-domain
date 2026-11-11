import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, Info, KeyRound, Lock, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { validateLoginForm } from '../utils/validation';
import Button from '../components/common/Button';
import { usePageMeta } from '../utils/usePageMeta';

export default function Login() {
  usePageMeta(
    'Login',
    'Sign in to Aurelia Motors demonstration portal as an administrator or showroom customer.'
  );

  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');

  const redirectedMessage = location.state?.authMessage;

  const handleSubmit = (e) => {
    e.preventDefault();
    setAuthError('');

    const { isValid, errors: validationErrors } = validateLoginForm({ email, password });
    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const result = login({ email, password, rememberMe });
    if (!result.success) {
      setAuthError(result.error);
      return;
    }

    navigate('/', { replace: true });
  };

  const fillCredentials = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setErrors({});
    setAuthError('');
  };

  return (
    <section className="flex min-h-[82vh] items-center justify-center bg-[#F3F4F6] px-4 py-14 sm:px-6">
      <div className="w-full max-w-md space-y-6">
        <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm sm:p-9">
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#111827] text-[#C5A46D]">
              <KeyRound className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="mt-4 font-display text-3xl font-semibold text-[#111827]">
              Welcome Back
            </h1>
            <p className="mt-1.5 text-sm text-gray-600">
              Sign in to access your Aurelia Motors demonstration account.
            </p>
          </div>

          {redirectedMessage && (
            <div
              role="status"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900"
            >
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B39058]" aria-hidden="true" />
              <span>{redirectedMessage}</span>
            </div>
          )}

          {authError && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {/* Email */}
            <div>
              <label htmlFor="login-email" className="block text-xs font-semibold text-gray-700 uppercase">
                Email Address
              </label>
              <div className="relative mt-1.5">
                <Mail
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400"
                  aria-hidden="true"
                />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  placeholder="admin@showroom.com"
                  aria-invalid={Boolean(errors.email)}
                  className={`w-full rounded-xl border py-2.5 pr-4 pl-10 text-sm text-[#111827] transition-colors focus:outline-none ${
                    errors.email
                      ? 'border-red-400 bg-red-50/40'
                      : 'border-gray-200 bg-[#F3F4F6]/60 focus:border-[#C5A46D] focus:bg-white'
                  }`}
                />
              </div>
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="login-password" className="block text-xs font-semibold text-gray-700 uppercase">
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400"
                  aria-hidden="true"
                />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
                  }}
                  placeholder="Enter your password"
                  aria-invalid={Boolean(errors.password)}
                  className={`w-full rounded-xl border py-2.5 pr-11 pl-10 text-sm text-[#111827] transition-colors focus:outline-none ${
                    errors.password
                      ? 'border-red-400 bg-red-50/40'
                      : 'border-gray-200 bg-[#F3F4F6]/60 focus:border-[#C5A46D] focus:bg-white'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded p-1 text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
            </div>

            {/* Remember me (demo only) */}
            <div className="flex items-center justify-between pt-1">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-gray-600 select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 accent-[#111827]"
                />
                <span>Keep me signed in across tabs</span>
              </label>
            </div>

            <Button type="submit" variant="primary" size="lg" className="mt-2 w-full">
              Sign In
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            New to Aurelia Motors?{' '}
            <Link to="/register" className="font-semibold text-[#111827] underline decoration-[#C5A46D] underline-offset-4 hover:text-[#9A7A44]">
              Create Customer Account
            </Link>
          </p>
        </div>

        {/* Demo Credentials Box */}
        <div className="rounded-2xl border border-gray-200 bg-[#111827] p-6 text-white shadow-sm">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#C5A46D] uppercase">
            Demo Credentials
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Click a profile below to populate the login form. Your active session stays signed in
            across page refreshes until you sign out.
          </p>

          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
              <div className="text-xs">
                <p className="font-semibold text-white">Admin Account</p>
                <p className="mt-0.5 text-gray-300">admin@showroom.com / Admin@123</p>
              </div>
              <button
                type="button"
                onClick={() => fillCredentials('admin@showroom.com', 'Admin@123')}
                className="shrink-0 rounded-lg bg-[#C5A46D] px-3 py-1.5 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#B39058] cursor-pointer"
              >
                Use Admin
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
              <div className="text-xs">
                <p className="font-semibold text-white">Customer Demo</p>
                <p className="mt-0.5 text-gray-300">customer@showroom.com / Customer@123</p>
              </div>
              <button
                type="button"
                onClick={() => fillCredentials('customer@showroom.com', 'Customer@123')}
                className="shrink-0 rounded-lg border border-white/25 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D] cursor-pointer"
              >
                Use Customer
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

