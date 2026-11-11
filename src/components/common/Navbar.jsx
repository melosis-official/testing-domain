import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, LogOut, Menu, ShieldCheck, User, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { currentUser, isAuthenticated, isAdmin, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    function handleOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setProfileOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleBrowseCars = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById('inventory');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/#inventory');
  };

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    setMobileOpen(false);
    if (location.pathname.startsWith('/admin')) {
      navigate('/');
    }
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium tracking-wide transition-colors duration-200 ${
      isActive ? 'text-[#C5A46D]' : 'text-gray-200 hover:text-[#C5A46D]'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#09090B]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Aurelia Motors Home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#C5A46D]/40 bg-[#111827] transition-colors group-hover:border-[#C5A46D]">
            <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
              <path
                d="M16 5L26 26H21.6L19.4 21H12.6L10.4 26H6L16 5ZM16 12.6L13.6 18H18.4L16 12.6Z"
                fill="#C5A46D"
              />
            </svg>
          </span>
          <div className="leading-tight">
            <span className="block font-display text-lg font-semibold tracking-[0.14em] text-white uppercase">
              Aurelia
            </span>
            <span className="block text-[10px] font-medium tracking-[0.32em] text-[#C5A46D] uppercase">
              Motors
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <a
            href="/#inventory"
            onClick={handleBrowseCars}
            className="text-sm font-medium tracking-wide text-gray-200 transition-colors duration-200 hover:text-[#C5A46D]"
          >
            Browse Cars
          </a>
          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
          {isAdmin && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wider uppercase transition-colors ${
                  isActive
                    ? 'border-[#C5A46D] bg-[#C5A46D] text-[#09090B]'
                    : 'border-[#C5A46D]/40 text-[#C5A46D] hover:border-[#C5A46D] hover:bg-[#C5A46D]/10'
                }`
              }
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Admin
            </NavLink>
          )}
        </nav>

        {/* Desktop Auth Controls */}
        <div className="hidden items-center gap-3 md:flex">
          {!isAuthenticated ? (
            <>
              <Link
                to="/register"
                className="px-3 py-2 text-sm font-medium text-gray-300 transition-colors hover:text-white"
              >
                Register
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-lg bg-[#C5A46D] px-5 py-2.5 text-sm font-semibold tracking-wide text-[#09090B] transition-all hover:bg-[#B39058]"
              >
                Login
              </Link>
            </>
          ) : (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2.5 rounded-lg border border-white/15 bg-[#111827] px-3.5 py-2 text-sm font-medium text-white transition-colors hover:border-[#C5A46D]/60 cursor-pointer"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C5A46D]/20 text-[#C5A46D]">
                  <User className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="max-w-[140px] truncate">{currentUser?.name}</span>
                <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#C5A46D] uppercase">
                  {currentUser?.role}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-gray-400 transition-transform ${
                    profileOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {profileOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-60 rounded-xl border border-white/10 bg-[#111827] p-2 shadow-2xl"
                >
                  <div className="border-b border-white/10 px-3 py-2.5">
                    <p className="truncate text-sm font-semibold text-white">
                      {currentUser?.name}
                    </p>
                    <p className="truncate text-xs text-gray-400">{currentUser?.email}</p>
                  </div>
                  <div className="pt-1.5">
                    {isAdmin && (
                      <Link
                        to="/admin"
                        role="menuitem"
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-gray-200 transition-colors hover:bg-white/5 hover:text-[#C5A46D]"
                      >
                        <ShieldCheck className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                        Admin Dashboard
                      </Link>
                    )}
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-red-400 transition-colors hover:bg-red-500/10 cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-lg border border-white/15 p-2 text-gray-200 transition-colors hover:border-[#C5A46D] hover:text-white md:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#09090B] px-4 py-5 md:hidden">
          <nav className="flex flex-col space-y-3" aria-label="Mobile Navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <a
              href="/#inventory"
              onClick={handleBrowseCars}
              className="text-sm font-medium tracking-wide text-gray-200 hover:text-[#C5A46D]"
            >
              Browse Cars
            </a>
            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
            {isAdmin && (
              <NavLink
                to="/admin"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#C5A46D]"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Admin Dashboard
              </NavLink>
            )}
          </nav>

          <div className="mt-5 border-t border-white/10 pt-4">
            {!isAuthenticated ? (
              <div className="flex flex-col gap-2.5">
                <Link
                  to="/login"
                  className="flex w-full items-center justify-center rounded-lg bg-[#C5A46D] px-4 py-2.5 text-sm font-semibold text-[#09090B]"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="flex w-full items-center justify-center rounded-lg border border-white/20 px-4 py-2.5 text-sm font-medium text-gray-200"
                >
                  Create Account
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg bg-[#111827] px-3.5 py-2.5">
                  <div>
                    <p className="text-sm font-semibold text-white">{currentUser?.name}</p>
                    <p className="text-xs text-gray-400">{currentUser?.email}</p>
                  </div>
                  <span className="rounded bg-[#C5A46D]/20 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#C5A46D] uppercase">
                    {currentUser?.role}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm font-medium text-red-400 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

