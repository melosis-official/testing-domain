import { ArrowLeft, CarFront, Compass } from 'lucide-react';
import Button from '../components/common/Button';
import { usePageMeta } from '../utils/usePageMeta';

export default function NotFound() {
  usePageMeta('Page Not Found', 'The requested showroom page could not be located.');

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-[#F3F4F6] px-4 py-20 sm:px-6">
      <div className="max-w-lg rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#111827] text-[#C5A46D]">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="mt-5 text-xs font-semibold tracking-[0.22em] text-[#C5A46D] uppercase">
          404 &bull; Off Route
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[#111827]">
          Showroom Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-gray-600">
          The route you requested does not match any active vehicle or dealership gallery page.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button to="/" variant="dark">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Button>
          <Button to="/#inventory" variant="outline-dark">
            <CarFront className="h-4 w-4" aria-hidden="true" />
            Browse Inventory
          </Button>
        </div>
      </div>
    </section>
  );
}

