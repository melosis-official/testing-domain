import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CarFront,
  CheckCircle2,
  Edit3,
  Info,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCars } from '../context/CarContext';
import { formatINR } from '../utils/formatCurrency';
import { validateCarForm } from '../utils/validation';
import Button from '../components/common/Button';
import { usePageMeta } from '../utils/usePageMeta';

const PRESET_IMAGES = [
  { label: 'BMW M340i (Sedan)', value: '/images/bmw-m340i.jpg' },
  { label: 'BMW i7 (Electric Flagship)', value: '/images/bmw-i7.jpg' },
  { label: 'Mercedes-Benz E-Class', value: '/images/mercedes-eclass.jpg' },
  { label: 'Mercedes-AMG G 63', value: '/images/mercedes-g63.jpg' },
  { label: 'Audi Q8 Quattro', value: '/images/audi-q8.jpg' },
  { label: 'Audi RS e-tron GT', value: '/images/audi-etron-gt.jpg' },
  { label: 'Porsche 911 Carrera', value: '/images/porsche-911.jpg' },
  { label: 'Porsche Cayenne S', value: '/images/porsche-cayenne.jpg' },
  { label: 'Toyota Camry Hybrid', value: '/images/toyota-camry.jpg' },
  { label: 'Toyota Fortuner Legender', value: '/images/toyota-fortuner.jpg' },
  { label: 'Hyundai Ioniq 5', value: '/images/hyundai-ioniq5.jpg' },
  { label: 'Hyundai Tucson', value: '/images/hyundai-tucson.jpg' },
  { label: 'Honda City e:HEV', value: '/images/honda-city.jpg' },
  { label: 'Honda Elevate ZX', value: '/images/honda-elevate.jpg' },
  { label: 'Tata Harrier', value: '/images/tata-harrier.jpg' },
  { label: 'Tata Curvv.ev', value: '/images/tata-curvv.jpg' },
  { label: 'Mahindra XUV700', value: '/images/mahindra-xuv700.jpg' },
  { label: 'Mahindra Thar Roxx', value: '/images/mahindra-tharroxx.jpg' },
  { label: 'Volkswagen Virtus GT', value: '/images/vw-virtus.jpg' },
  { label: 'Volkswagen Tiguan R-Line', value: '/images/vw-tiguan.jpg' },
];

const EMPTY_CAR_FORM = {
  brand: '',
  model: '',
  year: 2025,
  price: '',
  fuelType: 'Petrol',
  transmission: 'Automatic',
  mileage: '',
  engine: '',
  seatingCapacity: 5,
  bodyType: 'Luxury Sedan',
  exteriorColor: 'Obsidian Black Metallic',
  image: '/images/bmw-m340i.jpg',
  exteriorDetails: '',
  interiorDetails: '',
  description: '',
  featured: false,
  available: true,
};

export default function AdminDashboard() {
  usePageMeta(
    'Admin Dashboard',
    'Protected dealership inventory and user demonstration dashboard for Aurelia Motors.'
  );

  const { users, totalUsersCount } = useAuth();
  const { cars, stats, addCar, updateCar, deleteCar, toggleAvailability } = useCars();

  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formValues, setFormValues] = useState(EMPTY_CAR_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [toast, setToast] = useState('');

  const filteredCars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return cars;
    return cars.filter(
      (car) =>
        car.brand.toLowerCase().includes(q) ||
        car.model.toLowerCase().includes(q) ||
        car.fuelType.toLowerCase().includes(q)
    );
  }, [cars, searchQuery]);

  const showToast = (msg) => {
    setToast(msg);
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormValues(EMPTY_CAR_FORM);
    setFormErrors({});
    setModalOpen(true);
  };

  const openEditModal = (car) => {
    setEditingId(car.id);
    setFormValues({
      brand: car.brand,
      model: car.model,
      year: car.year,
      price: car.price,
      fuelType: car.fuelType,
      transmission: car.transmission,
      mileage: car.mileage,
      engine: car.engine,
      seatingCapacity: car.seatingCapacity,
      bodyType: car.bodyType || '',
      exteriorColor: car.exteriorColor || '',
      image: car.image,
      exteriorDetails: car.exteriorDetails || '',
      interiorDetails: car.interiorDetails || '',
      description: car.description,
      featured: car.featured,
      available: car.available,
    });
    setFormErrors({});
    setModalOpen(true);
  };

  const handleFieldChange = (field) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormValues((prev) => ({ ...prev, [field]: val }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSaveCar = (e) => {
    e.preventDefault();
    const { isValid, errors } = validateCarForm(formValues);
    if (!isValid) {
      setFormErrors(errors);
      return;
    }

    if (editingId) {
      updateCar(editingId, formValues);
      showToast(`Updated ${formValues.brand} ${formValues.model} in memory.`);
    } else {
      addCar(formValues);
      showToast(`Added ${formValues.brand} ${formValues.model} to showroom inventory.`);
    }
    setModalOpen(false);
  };

  const handleConfirmDelete = (car) => {
    deleteCar(car.id);
    setConfirmDeleteId(null);
    showToast(`Removed ${car.brand} ${car.model} from in-memory inventory.`);
  };

  const summaryCards = [
    {
      label: 'Total Vehicles',
      value: stats.totalCars,
      icon: CarFront,
      accent: 'bg-[#111827] text-[#C5A46D]',
    },
    {
      label: 'Available Units',
      value: stats.availableCars,
      icon: CheckCircle2,
      accent: 'bg-emerald-50 text-emerald-700',
    },
    {
      label: 'Sold Units',
      value: stats.soldCars,
      icon: XCircle,
      accent: 'bg-rose-50 text-rose-700',
    },
    {
      label: 'Demo Users',
      value: totalUsersCount,
      icon: Users,
      accent: 'bg-[#F7F3EB] text-[#9A7A44]',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F3F4F6] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#9A7A44] uppercase">
              <ShieldCheck className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
              Protected Admin Console
            </div>
            <h1 className="mt-1 font-display text-3xl font-semibold text-[#111827] sm:text-4xl">
              Showroom Management
            </h1>
          </div>

          <Button onClick={openAddModal} variant="primary" size="md">
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add New Vehicle
          </Button>
        </div>

        {/* In-Memory Notice */}
        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 text-xs text-amber-950">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B39058]" aria-hidden="true" />
          <span>
            In-Memory Demonstration: All additions, edits, status toggles, and deletions modify
            JavaScript runtime state only and revert to initial demo records upon page reload.
          </span>
        </div>

        {toast && (
          <div
            role="status"
            className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
          >
            <span>{toast}</span>
            <button
              type="button"
              onClick={() => setToast('')}
              aria-label="Dismiss notification"
              className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Metrics Cards */}
        <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {summaryCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div>
                  <dt className="text-xs font-medium tracking-wider text-gray-500 uppercase">
                    {card.label}
                  </dt>
                  <dd className="mt-1 font-display text-3xl font-semibold text-[#111827]">
                    {card.value}
                  </dd>
                </div>
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.accent}`}>
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
              </div>
            );
          })}
        </dl>

        {/* Inventory Table */}
        <div className="mt-8 rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-gray-200 p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#111827]">
                Vehicle Inventory ({filteredCars.length})
              </h2>
              <p className="text-xs text-gray-500">
                Toggle availability, edit details, or remove vehicles from the live catalog.
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter table by brand or model..."
                aria-label="Filter inventory table"
                className="w-full rounded-xl border border-gray-200 bg-[#F3F4F6]/60 py-2 pr-3 pl-9 text-sm text-[#111827] focus:border-[#C5A46D] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                  <th className="px-5 py-3.5">Vehicle</th>
                  <th className="px-4 py-3.5">Year</th>
                  <th className="px-4 py-3.5">Price</th>
                  <th className="px-4 py-3.5">Powertrain</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredCars.map((car) => (
                  <tr key={car.id} className="transition-colors hover:bg-gray-50/70">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={car.image}
                          alt={`${car.brand} ${car.model}`}
                          width="80"
                          height="50"
                          className="h-12 w-20 shrink-0 rounded-lg object-cover bg-gray-100"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = '/images/hero-showroom.jpg';
                          }}
                        />
                        <div>
                          <Link
                            to={`/cars/${car.id}`}
                            className="font-semibold text-[#111827] hover:text-[#9A7A44]"
                          >
                            {car.brand} {car.model}
                          </Link>
                          <p className="text-xs text-gray-500">
                            {car.bodyType}
                            {car.featured ? ' • Featured' : ''}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-gray-700">{car.year}</td>
                    <td className="px-4 py-3.5 font-semibold text-[#111827]">
                      {formatINR(car.price)}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-gray-600">
                      <p className="font-medium text-gray-800">{car.fuelType}</p>
                      <p>{car.transmission}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() => {
                          toggleAvailability(car.id);
                          showToast(
                            `Marked ${car.brand} ${car.model} as ${
                              car.available ? 'Sold' : 'Available'
                            }.`
                          );
                        }}
                        title="Click to toggle availability"
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                          car.available
                            ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                            : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            car.available ? 'bg-emerald-500' : 'bg-rose-500'
                          }`}
                        />
                        {car.available ? 'Available' : 'Sold'}
                      </button>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(car)}
                          aria-label={`Edit ${car.brand} ${car.model}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs font-medium text-gray-700 transition-colors hover:border-[#111827] hover:bg-gray-50 cursor-pointer"
                        >
                          <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                          Edit
                        </button>
                        {confirmDeleteId === car.id ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleConfirmDelete(car)}
                              className="rounded-lg bg-red-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-red-700 cursor-pointer"
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded-lg border border-gray-200 px-2 py-1.5 text-xs text-gray-600 hover:bg-gray-100 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(car.id)}
                            aria-label={`Delete ${car.brand} ${car.model}`}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredCars.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-10 text-center text-sm text-gray-500">
                      No inventory rows match &ldquo;{searchQuery}&rdquo;.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Registered Demo Users Table */}
        <div className="mt-8 rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 p-5 sm:p-6">
            <h2 className="font-display text-xl font-semibold text-[#111827]">
              In-Memory Registered Demo Users ({users.length})
            </h2>
            <p className="text-xs text-gray-500">
              Reflects preset accounts plus any customer registrations made during this session.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                  <th className="px-5 py-3">ID</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Mobile</th>
                  <th className="px-5 py-3">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="px-5 py-3 text-gray-500">#{u.id}</td>
                    <td className="px-4 py-3 font-medium text-[#111827]">{u.name}</td>
                    <td className="px-4 py-3 text-gray-600">{u.email}</td>
                    <td className="px-4 py-3 text-gray-600">{u.mobile || '—'}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase ${
                          u.role === 'admin'
                            ? 'bg-[#111827] text-[#C5A46D]'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add / Edit Car Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="car-modal-title"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h2 id="car-modal-title" className="font-display text-2xl font-semibold text-[#111827]">
                {editingId ? 'Edit Vehicle Details' : 'Add New Showroom Vehicle'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCar} noValidate className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="car-brand" className="block text-xs font-semibold text-gray-700 uppercase">
                    Brand *
                  </label>
                  <input
                    id="car-brand"
                    type="text"
                    value={formValues.brand}
                    onChange={handleFieldChange('brand')}
                    placeholder="e.g., BMW"
                    className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm focus:border-[#C5A46D] focus:outline-none"
                  />
                  {formErrors.brand && (
                    <p className="mt-1 text-xs text-red-600">{formErrors.brand}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="car-model" className="block text-xs font-semibold text-gray-700 uppercase">
                    Model *
                  </label>
                  <input
                    id="car-model"
                    type="text"
                    value={formValues.model}
                    onChange={handleFieldChange('model')}
                    placeholder="e.g., M5 Competition"
                    className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm focus:border-[#C5A46D] focus:outline-none"
                  />
                  {formErrors.model && (
                    <p className="mt-1 text-xs text-red-600">{formErrors.model}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="car-year" className="block text-xs font-semibold text-gray-700 uppercase">
                    Year *
                  </label>
                  <input
                    id="car-year"
                    type="number"
                    value={formValues.year}
                    onChange={handleFieldChange('year')}
                    className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm focus:border-[#C5A46D] focus:outline-none"
                  />
                  {formErrors.year && (
                    <p className="mt-1 text-xs text-red-600">{formErrors.year}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="car-price" className="block text-xs font-semibold text-gray-700 uppercase">
                    Price (INR) *
                  </label>
                  <input
                    id="car-price"
                    type="number"
                    value={formValues.price}
                    onChange={handleFieldChange('price')}
                    placeholder="7500000"
                    className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm focus:border-[#C5A46D] focus:outline-none"
                  />
                  {formErrors.price && (
                    <p className="mt-1 text-xs text-red-600">{formErrors.price}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="car-seats" className="block text-xs font-semibold text-gray-700 uppercase">
                    Seating *
                  </label>
                  <input
                    id="car-seats"
                    type="number"
                    value={formValues.seatingCapacity}
                    onChange={handleFieldChange('seatingCapacity')}
                    className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm focus:border-[#C5A46D] focus:outline-none"
                  />
                  {formErrors.seatingCapacity && (
                    <p className="mt-1 text-xs text-red-600">{formErrors.seatingCapacity}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="car-fuel" className="block text-xs font-semibold text-gray-700 uppercase">
                    Fuel Type *
                  </label>
                  <select
                    id="car-fuel"
                    value={formValues.fuelType}
                    onChange={handleFieldChange('fuelType')}
                    className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm focus:border-[#C5A46D] focus:outline-none"
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Electric">Electric</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="car-transmission" className="block text-xs font-semibold text-gray-700 uppercase">
                    Transmission *
                  </label>
                  <select
                    id="car-transmission"
                    value={formValues.transmission}
                    onChange={handleFieldChange('transmission')}
                    className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm focus:border-[#C5A46D] focus:outline-none"
                  >
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="car-mileage" className="block text-xs font-semibold text-gray-700 uppercase">
                    Mileage / Range *
                  </label>
                  <input
                    id="car-mileage"
                    type="text"
                    value={formValues.mileage}
                    onChange={handleFieldChange('mileage')}
                    placeholder="13.02 km/l"
                    className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm focus:border-[#C5A46D] focus:outline-none"
                  />
                  {formErrors.mileage && (
                    <p className="mt-1 text-xs text-red-600">{formErrors.mileage}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="car-engine" className="block text-xs font-semibold text-gray-700 uppercase">
                    Engine Spec *
                  </label>
                  <input
                    id="car-engine"
                    type="text"
                    value={formValues.engine}
                    onChange={handleFieldChange('engine')}
                    placeholder="3.0L TwinPower Turbo Inline-6"
                    className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm focus:border-[#C5A46D] focus:outline-none"
                  />
                  {formErrors.engine && (
                    <p className="mt-1 text-xs text-red-600">{formErrors.engine}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="car-image-select" className="block text-xs font-semibold text-gray-700 uppercase">
                    Showroom Image Asset *
                  </label>
                  <select
                    id="car-image-select"
                    value={
                      PRESET_IMAGES.some((p) => p.value === formValues.image)
                        ? formValues.image
                        : ''
                    }
                    onChange={handleFieldChange('image')}
                    className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm focus:border-[#C5A46D] focus:outline-none"
                  >
                    <option value="" disabled>
                      Select local showroom photo...
                    </option>
                    {PRESET_IMAGES.map((img) => (
                      <option key={img.value} value={img.value}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                  {formErrors.image && (
                    <p className="mt-1 text-xs text-red-600">{formErrors.image}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="car-body" className="block text-xs font-semibold text-gray-700 uppercase">
                    Body Style
                  </label>
                  <input
                    id="car-body"
                    type="text"
                    value={formValues.bodyType}
                    onChange={handleFieldChange('bodyType')}
                    placeholder="Performance Sedan"
                    className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm focus:border-[#C5A46D] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="car-color" className="block text-xs font-semibold text-gray-700 uppercase">
                    Exterior Color
                  </label>
                  <input
                    id="car-color"
                    type="text"
                    value={formValues.exteriorColor}
                    onChange={handleFieldChange('exteriorColor')}
                    placeholder="Tanzanite Blue Metallic"
                    className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm focus:border-[#C5A46D] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="car-desc" className="block text-xs font-semibold text-gray-700 uppercase">
                  Description *
                </label>
                <textarea
                  id="car-desc"
                  rows={3}
                  value={formValues.description}
                  onChange={handleFieldChange('description')}
                  placeholder="Enter editorial showroom vehicle overview..."
                  className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm focus:border-[#C5A46D] focus:outline-none"
                />
                {formErrors.description && (
                  <p className="mt-1 text-xs text-red-600">{formErrors.description}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1">
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={formValues.featured}
                    onChange={handleFieldChange('featured')}
                    className="h-4 w-4 rounded accent-[#111827]"
                  />
                  <span>Mark as Featured</span>
                </label>

                <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={formValues.available}
                    onChange={handleFieldChange('available')}
                    className="h-4 w-4 rounded accent-[#111827]"
                  />
                  <span>Available for Sale</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-4">
                <Button variant="outline-dark" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  {editingId ? 'Save Changes' : 'Add to Inventory'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

