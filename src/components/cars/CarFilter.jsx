import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';

export const PRICE_RANGES = [
  { value: 'all', label: 'All Price Tiers' },
  { value: 'under-25', label: 'Under ₹25 Lakh' },
  { value: '25-60', label: '₹25 Lakh – ₹60 Lakh' },
  { value: '60-150', label: '₹60 Lakh – ₹1.50 Cr' },
  { value: 'above-150', label: 'Above ₹1.50 Cr' },
];

export default function CarFilter({
  filters,
  onFilterChange,
  onReset,
  brands,
  totalResults,
  totalInventory,
}) {
  const hasActiveFilters =
    filters.search !== '' ||
    filters.brand !== 'all' ||
    filters.priceRange !== 'all' ||
    filters.fuelType !== 'all' ||
    filters.transmission !== 'all' ||
    filters.onlyAvailable ||
    filters.sortBy !== 'featured';

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#111827]">
          <SlidersHorizontal className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
          <span>Refine Inventory</span>
          <span className="ml-1 rounded-full bg-[#F3F4F6] px-2.5 py-0.5 text-xs font-medium text-gray-600">
            {totalResults} of {totalInventory} shown
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-gray-700 select-none">
            <input
              type="checkbox"
              checked={filters.onlyAvailable}
              onChange={(e) => onFilterChange('onlyAvailable', e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 accent-[#111827]"
            />
            <span>Available Only</span>
          </label>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 transition-colors hover:border-[#111827] hover:bg-gray-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Filters
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-6">
        {/* Search Input */}
        <div className="relative sm:col-span-2 lg:col-span-2">
          <label htmlFor="car-search" className="sr-only">
            Search cars by brand or model
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <input
            id="car-search"
            type="text"
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            placeholder="Search by brand or model (e.g., BMW, 911)..."
            className="w-full rounded-xl border border-gray-200 bg-[#F3F4F6]/60 py-2.5 pr-9 pl-10 text-sm text-[#111827] placeholder:text-gray-400 transition-colors focus:border-[#C5A46D] focus:bg-white focus:outline-none"
          />
          {filters.search && (
            <button
              type="button"
              onClick={() => onFilterChange('search', '')}
              aria-label="Clear search text"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-700 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Brand */}
        <div>
          <label htmlFor="filter-brand" className="sr-only">
            Filter by Brand
          </label>
          <select
            id="filter-brand"
            value={filters.brand}
            onChange={(e) => onFilterChange('brand', e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-[#F3F4F6]/60 px-3 py-2.5 text-sm text-[#111827] transition-colors focus:border-[#C5A46D] focus:bg-white focus:outline-none"
          >
            <option value="all">All Brands</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label htmlFor="filter-price" className="sr-only">
            Filter by Price Range
          </label>
          <select
            id="filter-price"
            value={filters.priceRange}
            onChange={(e) => onFilterChange('priceRange', e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-[#F3F4F6]/60 px-3 py-2.5 text-sm text-[#111827] transition-colors focus:border-[#C5A46D] focus:bg-white focus:outline-none"
          >
            {PRICE_RANGES.map((tier) => (
              <option key={tier.value} value={tier.value}>
                {tier.label}
              </option>
            ))}
          </select>
        </div>

        {/* Fuel Type */}
        <div>
          <label htmlFor="filter-fuel" className="sr-only">
            Filter by Fuel Type
          </label>
          <select
            id="filter-fuel"
            value={filters.fuelType}
            onChange={(e) => onFilterChange('fuelType', e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-[#F3F4F6]/60 px-3 py-2.5 text-sm text-[#111827] transition-colors focus:border-[#C5A46D] focus:bg-white focus:outline-none"
          >
            <option value="all">All Fuel Types</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Electric">Electric</option>
          </select>
        </div>

        {/* Transmission + Sort Combined cleanly in grid or separate row */}
        <div className="grid grid-cols-2 gap-2 sm:col-span-2 lg:col-span-1 lg:grid-cols-1">
          <label htmlFor="filter-transmission" className="sr-only">
            Filter by Transmission
          </label>
          <select
            id="filter-transmission"
            value={filters.transmission}
            onChange={(e) => onFilterChange('transmission', e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-[#F3F4F6]/60 px-3 py-2.5 text-sm text-[#111827] transition-colors focus:border-[#C5A46D] focus:bg-white focus:outline-none"
          >
            <option value="all">All Gearboxes</option>
            <option value="Automatic">Automatic</option>
            <option value="Manual">Manual</option>
          </select>
        </div>
      </div>

      {/* Secondary Sort Bar */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-3.5">
        <p className="text-xs text-gray-500">
          All vehicles include 150-point certification and documented provenance.
        </p>
        <div className="flex items-center gap-2">
          <label htmlFor="sort-cars" className="text-xs font-medium text-gray-600">
            Sort by:
          </label>
          <select
            id="sort-cars"
            value={filters.sortBy}
            onChange={(e) => onFilterChange('sortBy', e.target.value)}
            className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-[#111827] focus:border-[#C5A46D] focus:outline-none"
          >
            <option value="featured">Showroom Curated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="year-desc">Year: Newest First</option>
          </select>
        </div>
      </div>
    </div>
  );
}

