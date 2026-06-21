import { useState, useEffect } from "react";

// Custom hook: fetch cars from local data with optional filters
export const useCars = (filters = {}) => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    // Simulate async fetch from an API  
    const timer = setTimeout(async () => {
      try {
        const { cars: allCars } = await import("../data/cars");
        let filtered = [...allCars];
        if (filters.category && filters.category !== "All") {
          filtered = filtered.filter((c) => c.category === filters.category);
        }
        if (filters.brand && filters.brand !== "All") {
          filtered = filtered.filter((c) => c.brand === filters.brand);
        }
        if (filters.search) {
          const q = filters.search.toLowerCase();
          filtered = filtered.filter(
            (c) => c.name.toLowerCase().includes(q) || c.brand.toLowerCase().includes(q)
          );
        }
        if (filters.maxPrice) {
          filtered = filtered.filter((c) => c.price <= filters.maxPrice);
        }
        setCars(filtered);
        setLoading(false);
      } catch (e) {
        setError(e.message);
        setLoading(false);
      }
    }, 400);
    return () => clearTimeout(timer);
    // eslint-disable-next-line
  }, [filters.category, filters.brand, filters.search, filters.maxPrice]);

  return { cars, loading, error };
};

// Custom hook: scroll to top on route change
export const useScrollToTop = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
};

// Custom hook: local storage
export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error(e);
    }
  };

  return [storedValue, setValue];
};

// Custom hook: fetch a single car by id
export const useCarById = (id) => {
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(async () => {
      const { cars } = await import("../data/cars");
      const found = cars.find((c) => c.id === Number(id));
      setCar(found || null);
      setLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [id]);

  return { car, loading };
};

