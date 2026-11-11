import { Link } from 'react-router-dom';
import { ArrowRight, Fuel, Gauge, Settings2 } from 'lucide-react';
import { formatINR } from '../../utils/formatCurrency';

export default function CarCard({ car, showFeaturedBadge = true }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A46D]/50 hover:shadow-xl">
      {/* Image Container */}
      <Link
        to={`/cars/${car.id}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#111827]"
        aria-label={`View details for ${car.year} ${car.brand} ${car.model}`}
      >
        <img
          src={car.image}
          alt={`${car.year} ${car.brand} ${car.model} exterior showroom photograph`}
          width="640"
          height="400"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = '/images/hero-showroom.jpg';
          }}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

        {/* Badges */}
        <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2">
          {showFeaturedBadge && car.featured && (
            <span className="rounded-full bg-[#C5A46D] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#09090B] uppercase shadow-sm">
              Featured
            </span>
          )}
          <span
            className={`rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider uppercase backdrop-blur-md ${
              car.available
                ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-400/30'
                : 'bg-zinc-900/85 text-rose-300 border border-rose-400/30'
            }`}
          >
            {car.available ? 'Available' : 'Sold'}
          </span>
        </div>

        <span className="absolute right-3.5 bottom-3 rounded-md bg-black/65 px-2.5 py-1 text-xs font-medium text-gray-100 backdrop-blur-sm">
          {car.year}
        </span>
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#C5A46D] uppercase">
              {car.brand}
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#111827] transition-colors group-hover:text-[#09090B]">
              <Link to={`/cars/${car.id}`}>{car.model}</Link>
            </h3>
          </div>
        </div>

        <p className="mt-3 text-2xl font-bold tracking-tight text-[#111827]">
          {formatINR(car.price)}
        </p>

        {/* Key Specs */}
        <dl className="mt-4 grid grid-cols-3 gap-2 border-y border-gray-100 py-3.5 text-xs">
          <div className="flex flex-col gap-1">
            <dt className="flex items-center gap-1 text-gray-400">
              <Fuel className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
              <span>Fuel</span>
            </dt>
            <dd className="truncate font-medium text-gray-800">{car.fuelType}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="flex items-center gap-1 text-gray-400">
              <Settings2 className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
              <span>Gearbox</span>
            </dt>
            <dd className="truncate font-medium text-gray-800">{car.transmission}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="flex items-center gap-1 text-gray-400">
              <Gauge className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
              <span>Efficiency</span>
            </dt>
            <dd className="truncate font-medium text-gray-800">{car.mileage}</dd>
          </div>
        </dl>

        {/* CTA */}
        <div className="mt-auto pt-4">
          <Link
            to={`/cars/${car.id}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#111827] px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#09090B] hover:text-[#C5A46D]"
          >
            View Details
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

