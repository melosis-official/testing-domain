import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { initialCars } from '../data/cars';

const CarContext = createContext(null);

export function CarProvider({ children }) {
  const [cars, setCars] = useState(() => initialCars);
  const [inquiries, setInquiries] = useState([]);

  const addCar = useCallback((carInput) => {
    setCars((prev) => {
      const nextId = prev.reduce((max, c) => Math.max(max, c.id), 0) + 1;
      const primaryImage = carInput.image.trim();
      const newCar = {
        id: nextId,
        brand: carInput.brand.trim(),
        model: carInput.model.trim(),
        year: Number(carInput.year),
        price: Number(carInput.price),
        fuelType: carInput.fuelType,
        transmission: carInput.transmission,
        mileage: carInput.mileage.trim(),
        engine: carInput.engine.trim(),
        seatingCapacity: Number(carInput.seatingCapacity),
        bodyType: carInput.bodyType?.trim() || 'Luxury Vehicle',
        exteriorColor: carInput.exteriorColor?.trim() || 'Metallic Obsidian',
        exteriorDetails:
          carInput.exteriorDetails?.trim() ||
          'LED Matrix Headlights, Sculpted Alloy Wheels, Signature Grille',
        interiorDetails:
          carInput.interiorDetails?.trim() ||
          'Hand-Stitched Leather Upholstery, Digital Cockpit, Ambient Lighting',
        description: carInput.description.trim(),
        image: primaryImage,
        gallery: [
          { url: primaryImage, caption: 'Primary Showroom Profile' },
          { url: '/images/interior-executive.jpg', caption: 'Crafted Luxury Cabin' },
          { url: '/images/interior-sport.jpg', caption: 'Cockpit & Instrumentation' },
        ],
        featured: Boolean(carInput.featured),
        available: Boolean(carInput.available),
      };
      return [newCar, ...prev];
    });
  }, []);

  const updateCar = useCallback((id, updatedFields) => {
    const numericId = Number(id);
    setCars((prev) =>
      prev.map((car) => {
        if (car.id !== numericId) return car;
        const nextImage = updatedFields.image?.trim() || car.image;
        const nextGallery =
          car.gallery && car.gallery.length > 0
            ? [{ url: nextImage, caption: car.gallery[0].caption }, ...car.gallery.slice(1)]
            : [{ url: nextImage, caption: 'Primary Showroom Profile' }];

        return {
          ...car,
          ...updatedFields,
          year: Number(updatedFields.year ?? car.year),
          price: Number(updatedFields.price ?? car.price),
          seatingCapacity: Number(updatedFields.seatingCapacity ?? car.seatingCapacity),
          image: nextImage,
          gallery: nextGallery,
        };
      })
    );
  }, []);

  const deleteCar = useCallback((id) => {
    const numericId = Number(id);
    setCars((prev) => prev.filter((car) => car.id !== numericId));
  }, []);

  const toggleAvailability = useCallback((id) => {
    const numericId = Number(id);
    setCars((prev) =>
      prev.map((car) =>
        car.id === numericId ? { ...car, available: !car.available } : car
      )
    );
  }, []);

  const getCarById = useCallback(
    (id) => {
      const numericId = Number(id);
      return cars.find((car) => car.id === numericId) || null;
    },
    [cars]
  );

  const submitInquiry = useCallback((payload) => {
    const referenceId = `AUR-${Math.floor(100000 + Math.random() * 900000)}`;
    const record = {
      id: Date.now(),
      referenceId,
      ...payload,
      submittedAt: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setInquiries((prev) => [record, ...prev]);
    return record;
  }, []);

  const brands = useMemo(() => {
    const unique = new Set(cars.map((car) => car.brand));
    return Array.from(unique).sort((a, b) => a.localeCompare(b));
  }, [cars]);

  const stats = useMemo(() => {
    const totalCars = cars.length;
    const availableCars = cars.filter((c) => c.available).length;
    const soldCars = totalCars - availableCars;
    const featuredCars = cars.filter((c) => c.featured).length;
    return { totalCars, availableCars, soldCars, featuredCars };
  }, [cars]);

  const value = useMemo(
    () => ({
      cars,
      brands,
      stats,
      inquiries,
      addCar,
      updateCar,
      deleteCar,
      toggleAvailability,
      getCarById,
      submitInquiry,
    }),
    [
      cars,
      brands,
      stats,
      inquiries,
      addCar,
      updateCar,
      deleteCar,
      toggleAvailability,
      getCarById,
      submitInquiry,
    ]
  );

  return <CarContext.Provider value={value}>{children}</CarContext.Provider>;
}

export function useCars() {
  const ctx = useContext(CarContext);
  if (!ctx) {
    throw new Error('useCars must be used within a CarProvider.');
  }
  return ctx;
}

