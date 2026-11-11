import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, Info, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { validateRegisterForm } from '../utils/validation';
import Button from '../components/common/Button';
import { usePageMeta } from '../utils/usePageMeta';

export default function Register() {
  usePageMeta(
    'Customer Registration',
    'Register a demonstration customer profile at Aurelia Motors.'
  );

  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) setServerError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError('');

    const { isValid, errors: validationErrors } = validateRegisterForm(formData);
    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    const result = register({
      name: formData.name,
      email: formData.email,
      mobile: formData.mobile,
      password: formData.password,
    });

    if (!result.success) {
      setServerError(result.error);
      return;
    }

    navigate('/', { replace: true });
  };

  const inputClass = (hasError) =>
    `mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm text-[#111827] transition-colors focus:outline-none ${
      hasError
        ? 'border-red-400 bg-red-50/40'
        : 'border-gray-200 bg-[#F3F4F6]/60 focus:border-[#C5A46D] focus:bg-white'
    }`;

  return (
    <section className="flex min-h-[84vh] items-center justify-center bg-[#F3F4F6] px-4 py-14 sm:px-6">
      <div className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white p-7 shadow-sm sm:p-9">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#111827] text-[#C5A46D]">
            <UserPlus className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 font-display text-3xl font-semibold text-[#111827]">
            Create Client Account
          </h1>
          <p className="mt-1.5 text-sm text-gray-600">
            Register to explore personalized showroom access during your current session.
          </p>
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-900">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B39058]" aria-hidden="true" />
          <span>
            Demonstration Notice: Customer registrations stay active across page refreshes within
            your current browser session. For demonstration purposes only.
          </span>
        </div>

        {serverError && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{serverError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label htmlFor="reg-name" className="block text-xs font-semibold text-gray-700 uppercase">
              Full Name *
            </label>
            <input
              id="reg-name"
              type="text"
              value={formData.name}
              onChange={handleChange('name')}
              placeholder="e.g., Rohan Verma"
              aria-invalid={Boolean(errors.name)}
              className={inputClass(errors.name)}
            />
            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-email" className="block text-xs font-semibold text-gray-700 uppercase">
                Email Address *
              </label>
              <input
                id="reg-email"
                type="email"
                value={formData.email}
                onChange={handleChange('email')}
                placeholder="rohan@example.com"
                aria-invalid={Boolean(errors.email)}
                className={inputClass(errors.email)}
              />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="reg-mobile" className="block text-xs font-semibold text-gray-700 uppercase">
                Mobile Number *
              </label>
              <input
                id="reg-mobile"
                type="tel"
                value={formData.mobile}
                onChange={handleChange('mobile')}
                placeholder="9820012345"
                aria-invalid={Boolean(errors.mobile)}
                className={inputClass(errors.mobile)}
              />
              {errors.mobile && <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-password" className="block text-xs font-semibold text-gray-700 uppercase">
                Password *
              </label>
              <div className="relative">
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange('password')}
                  placeholder="Min. 6 characters"
                  aria-invalid={Boolean(errors.password)}
                  className={`${inputClass(errors.password)} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute top-1/2 right-3 -translate-y-1/2 pt-1 text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
            </div>

            <div>
              <label htmlFor="reg-confirm" className="block text-xs font-semibold text-gray-700 uppercase">
                Confirm Password *
              </label>
              <div className="relative">
                <input
                  id="reg-confirm"
                  type={showConfirm ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={handleChange('confirmPassword')}
                  placeholder="Repeat password"
                  aria-invalid={Boolean(errors.confirmPassword)}
                  className={`${inputClass(errors.confirmPassword)} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((p) => !p)}
                  aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                  className="absolute top-1/2 right-3 -translate-y-1/2 pt-1 text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-600">{errors.confirmPassword}</p>
              )}
            </div>
          </div>

          <Button type="submit" variant="primary" size="lg" className="mt-3 w-full">
            Register &amp; Sign In
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#111827] underline decoration-[#C5A46D] underline-offset-4 hover:text-[#9A7A44]">
            Sign In
          </Link>
        </p>
      </div>
    </section>
  );
}

