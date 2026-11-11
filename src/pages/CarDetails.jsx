import { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CarFront,
  CheckCircle2,
  Cpu,
  Fuel,
  Gauge,
  Palette,
  PhoneCall,
  Settings2,
  ShieldCheck,
  Users,
  XCircle,
} from 'lucide-react';
import { useCars } from '../context/CarContext';
import { formatINR } from '../utils/formatCurrency';
import CarGallery from '../components/cars/CarGallery';
import CarCard from '../components/cars/CarCard';
import Button from '../components/common/Button';
import { usePageMeta } from '../utils/usePageMeta';

export default function CarDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cars, getCarById } = useCars();

  const car = getCarById(id);

  usePageMeta(
    car ? `${car.year} ${car.brand} ${car.model}` : 'Vehicle Not Found',
    car
      ? `${car.year} ${car.brand} ${car.model} priced at ${formatINR(car.price)}. ${car.engine}.`
      : 'Requested vehicle could not be found in showroom inventory.'
  );

  const similarCars = useMemo(() => {
    if (!car) return [];
    const others = cars.filter((item) => item.id !== car.id);
    const scored = others.map((item) => {
      let score = 0;
      if (item.brand === car.brand) score += 3;
      if (item.fuelType === car.fuelType) score += 2;
      if (Math.abs(item.price - car.price) <= car.price * 0.4) score += 2;
      if (item.available) score += 1;
      return { item, score };
    });
    scored.sort((a, b) => b.score - a.score || a.item.id - b.item.id);
    return scored.slice(0, 3).map((entry) => entry.item);
  }, [cars, car]);

  if (!car) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <div className="rounded-2xl border border-gray-200 bg-white p-10 shadow-sm">
          <CarFront className="mx-auto h-12 w-12 text-gray-400" aria-hidden="true" />
          <h1 className="mt-4 font-display text-3xl font-semibold text-[#111827]">
            Vehicle Not Found
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            The requested vehicle record does not exist or may have been removed in the current
            session.
          </p>
          <div className="mt-7">
            <Button to="/#inventory" variant="dark">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Showroom Inventory
            </Button>
          </div>
        </div>
      </section>
    );
  }

  const carTitle = `${car.year} ${car.brand} ${car.model}`;

  const handleContactShowroom = () => {
    navigate('/contact', {
      state: {
        subject: `Inquiry: ${carTitle}`,
        message: `Hello Aurelia Motors team,\n\nI would like to request detailed specifications and schedule a private showroom viewing for the ${carTitle} listed at ${formatINR(car.price)}.`,
      },
    });
  };

  const quickSpecs = [
    { label: 'Manufacturing Year', value: car.year, icon: Calendar },
    { label: 'Fuel Type', value: car.fuelType, icon: Fuel },
    { label: 'Transmission', value: car.transmission, icon: Settings2 },
    { label: 'Efficiency / Range', value: car.mileage, icon: Gauge },
    { label: 'Seating Capacity', value: `${car.seatingCapacity} Seater`, icon: Users },
    { label: 'Exterior Finish', value: car.exteriorColor, icon: Palette },
  ];

  return (
    <div className="bg-white">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-gray-200 bg-[#F3F4F6]/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <Link
            to="/#inventory"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-700 transition-colors hover:text-[#111827]"
          >
            <ArrowLeft className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
            Back to Inventory
          </Link>
          <p className="text-xs text-gray-500">
            Inventory ID #{car.id} &bull; {car.bodyType}
          </p>
        </div>
      </div>

      {/* Main Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Gallery */}
          <div className="lg:col-span-7">
            <CarGallery
              key={car.id}
              gallery={car.gallery}
              fallbackImage={car.image}
              carTitle={carTitle}
              available={car.available}
            />
          </div>

          {/* Right Summary & Specs */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#C5A46D] uppercase">
                {car.brand}
              </span>
              {car.featured && (
                <span className="rounded-full bg-[#F7F3EB] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#9A7A44] uppercase">
                  Featured Vehicle
                </span>
              )}
            </div>

            <h1 className="mt-2 font-display text-3xl font-semibold text-[#111827] sm:text-4xl">
              {car.model}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3 border-b border-gray-100 pb-5">
              <div>
                <p className="text-xs text-gray-500 uppercase">Showroom Ex-Gallery Price</p>
                <p className="mt-0.5 text-3xl font-bold tracking-tight text-[#111827]">
                  {formatINR(car.price)}
                </p>
              </div>
              <div
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                  car.available
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-rose-50 text-rose-700'
                }`}
              >
                {car.available ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Available Now
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4" aria-hidden="true" />
                    Sold
                  </>
                )}
              </div>
            </div>

            {/* Engine Callout */}
            <div className="mt-5 rounded-xl bg-[#F3F4F6] p-4">
              <div className="flex items-start gap-3">
                <Cpu className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-gray-500 uppercase">
                    Engine &amp; Powertrain
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#111827]">{car.engine}</p>
                </div>
              </div>
            </div>

            {/* Quick Spec Grid */}
            <dl className="mt-5 grid grid-cols-2 gap-3.5">
              {quickSpecs.map((spec) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-gray-100 bg-gray-50/60 p-3.5"
                  >
                    <dt className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Icon className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
                      <span>{spec.label}</span>
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#111827]">{spec.value}</dd>
                  </div>
                );
              })}
            </dl>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-col gap-3">
              <Button onClick={handleContactShowroom} variant="primary" size="lg" className="w-full">
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                Contact Showroom
              </Button>
              <Button to="/#inventory" variant="outline-dark" size="md" className="w-full">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Browse More Vehicles
              </Button>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-gray-500">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
              <span>Includes 150-point inspection dossier &amp; verified service provenance.</span>
            </div>
          </div>
        </div>

        {/* Detailed Overview + Exterior / Interior */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-7">
            <h2 className="font-display text-xl font-semibold text-[#111827]">
              Vehicle Overview
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">{car.description}</p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-7">
            <h2 className="font-display text-xl font-semibold text-[#111827]">
              Exterior Craftsmanship
            </h2>
            <p className="mt-2 text-xs font-semibold tracking-wider text-[#C5A46D] uppercase">
              Finish: {car.exteriorColor}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-gray-600">
              {car.exteriorDetails}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-7">
            <h2 className="font-display text-xl font-semibold text-[#111827]">
              Interior Appointments
            </h2>
            <p className="mt-2 text-xs font-semibold tracking-wider text-[#C5A46D] uppercase">
              Cabin Capacity: {car.seatingCapacity} Passengers
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-gray-600">
              {car.interiorDetails}
            </p>
          </div>
        </div>
      </section>

      {/* Similar Vehicles */}
      {similarCars.length > 0 && (
        <section
          className="border-t border-gray-200 bg-[#F3F4F6] py-16 sm:py-20"
          aria-labelledby="similar-heading"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#C5A46D] uppercase">
                  Curated Alternatives
                </p>
                <h2
                  id="similar-heading"
                  className="mt-1 font-display text-2xl font-semibold text-[#111827] sm:text-3xl"
                >
                  Similar Vehicles in Showroom
                </h2>
              </div>
              <Link
                to="/#inventory"
                className="text-sm font-semibold text-[#111827] hover:text-[#C5A46D]"
              >
                View All
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similarCars.map((similar) => (
                <CarCard key={similar.id} car={similar} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
