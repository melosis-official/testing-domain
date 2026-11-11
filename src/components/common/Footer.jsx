import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Mail, MapPin, Phone, Youtube, Clock } from 'lucide-react';
import { showroomInfo } from '../../data/testimonials';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#09090B] text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#C5A46D]/40 bg-[#111827]">
                <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
                  <path
                    d="M16 5L26 26H21.6L19.4 21H12.6L10.4 26H6L16 5ZM16 12.6L13.6 18H18.4L16 12.6Z"
                    fill="#C5A46D"
                  />
                </svg>
              </span>
              <div>
                <span className="block font-display text-lg font-semibold tracking-[0.14em] text-white uppercase">
                  Aurelia
                </span>
                <span className="block text-[10px] font-medium tracking-[0.3em] text-[#C5A46D] uppercase">
                  Motors
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Curated luxury, performance, and executive automobiles presented with certified
              provenance, transparent pricing, and private concierge service.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Aurelia Motors on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#linkedin"
                onClick={(e) => e.preventDefault()}
                aria-label="Aurelia Motors on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#youtube"
                onClick={(e) => e.preventDefault()}
                aria-label="Aurelia Motors on YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D]"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h2 className="text-xs font-semibold tracking-[0.2em] text-[#C5A46D] uppercase">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-gray-400 transition-colors hover:text-white">
                  Showroom Home
                </Link>
              </li>
              <li>
                <Link to="/#inventory" className="text-gray-400 transition-colors hover:text-white">
                  Browse Inventory
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 transition-colors hover:text-white">
                  About Our Dealership
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 transition-colors hover:text-white">
                  Book Private Viewing
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Portal */}
          <div>
            <h2 className="text-xs font-semibold tracking-[0.2em] text-[#C5A46D] uppercase">
              Client Portal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/login" className="text-gray-400 transition-colors hover:text-white">
                  Member Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-gray-400 transition-colors hover:text-white">
                  Customer Registration
                </Link>
              </li>
              <li>
                <Link to="/admin" className="text-gray-400 transition-colors hover:text-white">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
            <div className="mt-5 rounded-lg border border-white/10 bg-[#111827] p-3 text-xs leading-relaxed text-gray-400">
              Demo Mode: Frontend-only showroom demonstration. Active login sessions persist across
              page refreshes until sign out.
            </div>
          </div>

          {/* Showroom Details */}
          <div>
            <h2 className="text-xs font-semibold tracking-[0.2em] text-[#C5A46D] uppercase">
              Flagship Gallery
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                <span>{showroomInfo.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                <span>{showroomInfo.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                <span>{showroomInfo.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                <span>Mon–Sat: 10 AM – 8 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-gray-500 sm:flex-row">
          <p>&copy; {currentYear} {showroomInfo.name}. Demonstration Automobile Showroom.</p>
          <p>Static Frontend Showcase &bull; Built with React, Tailwind CSS &amp; Vite</p>
        </div>
      </div>
    </footer>
  );
}

