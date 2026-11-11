import { useCallback, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BadgeIndianRupee,
  CarFront,
  Headset,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { useCars } from '../context/CarContext';
import { testimonials } from '../data/testimonials';
import CarCard from '../components/cars/CarCard';
import CarFilter from '../components/cars/CarFilter';
import Button from '../components/common/Button';
import { usePageMeta } from '../utils/usePageMeta';

const INITIAL_FILTERS = {
  search: '',
  brand: 'all',
  priceRange: 'all',
  fuelType: 'all',
  transmission: 'all',
  onlyAvailable: false,
  sortBy: 'featured',
};

const WHY_CHOOSE_US = [
  {
    icon: ShieldCheck,
    title: 'Certified Vehicles',
    description:
      'Every automobile passes our 150-point mechanical, structural, and diagnostic inspection before entering the showroom floor.',
  },
  {
    icon: BadgeIndianRupee,
    title: 'Transparent Pricing',
    description:
      'Clear, itemized Indian Rupee pricing with complete documentation and zero concealed dealership handling fees.',
  },
  {
    icon: Award,
    title: 'Trusted Dealership',
    description:
      'Over 14 years of verified provenance, OEM-backed service records, and collector-grade vehicle curation.',
  },
  {
    icon: Headset,
    title: 'Customer Assistance',
    description:
      'Dedicated relationship specialists assist with private viewings, test drives, registration, and white-glove delivery.',
  },
];

function matchesPriceRange(price, range) {
  switch (range) {
    case 'under-25':
      return price < 2500000;
    case '25-60':
      return price >= 2500000 && price <= 6000000;
    case '60-150':
      return price > 6000000 && price <= 15000000;
    case 'above-150':
      return price > 15000000;
    default:
      return true;
  }
}

export default function Home() {
  usePageMeta(
    'Luxury & Executive Car Showroom',
    'Explore Aurelia Motors curated inventory of certified luxury sedans, performance coupes, electric flagships, and executive SUVs.'
  );

  const { cars, brands } = useCars();
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const handleFilterChange = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
  }, []);

  const featuredCars = useMemo(
    () => cars.filter((car) => car.featured).slice(0, 8),
    [cars]
  );

  const filteredCars = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    const matched = cars.filter((car) => {
      if (filters.onlyAvailable && !car.available) return false;

      if (query) {
        const fullName = `${car.brand} ${car.model}`.toLowerCase();
        if (!fullName.includes(query)) return false;
      }

      if (filters.brand !== 'all' && car.brand !== filters.brand) return false;
      if (!matchesPriceRange(car.price, filters.priceRange)) return false;
      if (filters.fuelType !== 'all' && car.fuelType !== filters.fuelType) return false;
      if (filters.transmission !== 'all' && car.transmission !== filters.transmission) {
        return false;
      }
      return true;
    });

    const sorted = [...matched];
    switch (filters.sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'year-desc':
        sorted.sort((a, b) => b.year - a.year || a.price - b.price);
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || a.id - b.id);
        break;
    }
    return sorted;
  }, [cars, filters]);

  const scrollToInventory = () => {
    const el = document.getElementById('inventory');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#09090B] text-white">
        <div className="absolute inset-0">
          <img
            src="/images/hero-showroom.jpg"
            alt="Aurelia Motors luxury automotive showroom gallery"
            width="1600"
            height="900"
            className="h-full w-full object-cover object-center opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/80 to-[#09090B]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-black/30" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/40 bg-[#111827]/80 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#C5A46D] uppercase backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Curated Automotive Gallery
            </div>

            <h1 className="mt-6 font-display text-4xl leading-[1.1] font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Find Your Perfect Drive
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg">
              Discover hand-selected luxury sedans, flagship EVs, and performance SUVs across ten
              renowned marques — each certified with documented provenance and transparent pricing.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button onClick={scrollToInventory} variant="primary" size="lg">
                Explore Cars
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                to="/contact"
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:border-[#C5A46D] hover:bg-[#C5A46D] hover:text-[#09090B]"
              >
                Contact Us
              </Button>
            </div>

            <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-7">
              <div>
                <dt className="text-xs tracking-wider text-gray-400 uppercase">Marques</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-white">10+</dd>
              </div>
              <div>
                <dt className="text-xs tracking-wider text-gray-400 uppercase">Inspection</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-[#C5A46D]">150-Pt</dd>
              </div>
              <div>
                <dt className="text-xs tracking-wider text-gray-400 uppercase">Rating</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-white">4.9 / 5</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Featured Vehicles Section */}
      <section className="bg-white py-20 sm:py-24" aria-labelledby="featured-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#C5A46D] uppercase">
                Showroom Highlights
              </p>
              <h2
                id="featured-heading"
                className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl"
              >
                Featured Collection
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-gray-600 sm:text-base">
                Signature automobiles currently taking center stage inside our flagship Worli
                gallery.
              </p>
            </div>

            <button
              type="button"
              onClick={scrollToInventory}
              className="inline-flex items-center gap-2 self-start text-sm font-semibold text-[#111827] transition-colors hover:text-[#C5A46D] sm:self-auto cursor-pointer"
            >
              View Full Inventory
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} showFeaturedBadge />
            ))}
          </div>
        </div>
      </section>

      {/* Full Inventory & Filter Section */}
      <section
        id="inventory"
        className="scroll-mt-20 border-t border-gray-200/70 bg-[#F3F4F6] py-20 sm:py-24"
        aria-labelledby="inventory-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#C5A46D] uppercase">
              Complete Catalog
            </p>
            <h2
              id="inventory-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl"
            >
              Explore Showroom Inventory
            </h2>
            <p className="mt-2 text-sm text-gray-600 sm:text-base">
              Search and filter across luxury German flagships, executive hybrids, and modern Indian
              SUVs.
            </p>
          </div>

          <CarFilter
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
            brands={brands}
            totalResults={filteredCars.length}
            totalInventory={cars.length}
          />

          {filteredCars.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-12 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F3F4F6] text-gray-400">
                <CarFront className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#111827]">
                No Vehicles Match Your Criteria
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-gray-600">
                Try broadening your price tier, clearing the search term, or resetting all active
                filters to explore our full showroom lineup.
              </p>
              <div className="mt-6">
                <Button onClick={handleResetFilters} variant="dark">
                  Reset All Filters
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCars.map((car) => (
                <CarCard key={car.id} car={car} showFeaturedBadge />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-20 sm:py-24" aria-labelledby="why-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#C5A46D] uppercase">
              The Aurelia Standard
            </p>
            <h2
              id="why-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl"
            >
              Why Discerning Drivers Choose Us
            </h2>
            <p className="mt-3 text-sm text-gray-600 sm:text-base">
              Built on engineering scrutiny, clear pricing, and attentive long-term ownership care.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A46D]/60 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#111827] text-[#C5A46D]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-gray-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section
        className="border-t border-gray-200/70 bg-[#F3F4F6] py-20 sm:py-24"
        aria-labelledby="testimonials-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#C5A46D] uppercase">
              Client Stories
            </p>
            <h2
              id="testimonials-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl"
            >
              Trusted by Enthusiasts &amp; Collectors
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-7 shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#C5A46D]" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#C5A46D] text-[#C5A46D]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-gray-700">
                    &ldquo;{item.feedback}&rdquo;
                  </p>
                </div>

                <footer className="mt-6 border-t border-gray-100 pt-4">
                  <p className="font-semibold text-[#111827]">{item.name}</p>
                  <p className="text-xs text-gray-500">
                    {item.vehicle} &bull; {item.city}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="bg-[#111827] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-white/10 bg-[#09090B] p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#C5A46D] uppercase">
                Private Appointments
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
                Ready to Experience Your Next Automobile?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-300 sm:text-base">
                Schedule a private showroom viewing in Mumbai or connect with our specialists for
                personalized spec sheets and delivery options.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Button onClick={scrollToInventory} variant="primary" size="lg">
                Explore Available Cars
              </Button>
              <Button
                to="/contact"
                variant="outline"
                size="lg"
                className="border-white/25 text-white hover:border-[#C5A46D] hover:bg-[#C5A46D] hover:text-[#09090B]"
              >
                Schedule Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

