'use client';

import { useLocalStorage } from './useLocalStorage';
import { Unit, UnitFilters, UnitFormData } from '@/types/unit';
import { getUnits as getMockUnits } from '@/lib/mockData';
import { generateId } from '@/lib/utils';

export function useUnits() {
  const [units, setUnits, isInitialized] = useLocalStorage<Unit[]>('veloxtra-units', getMockUnits());

  // Get all units
  const getAllUnits = (): Unit[] => {
    return units;
  };

  // Get unit by ID
  const getUnitById = (id: string): Unit | undefined => {
    return units.find(unit => unit.id === id);
  };

  // Filter units
  const filterUnits = (filters: UnitFilters): Unit[] => {
    return units.filter(unit => {
      // Search filter (searches across multiple fields)
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          unit.make.toLowerCase().includes(searchLower) ||
          unit.model.toLowerCase().includes(searchLower) ||
          unit.vin.toLowerCase().includes(searchLower) ||
          unit.stockNumber.toLowerCase().includes(searchLower) ||
          unit.year.toString().includes(searchLower);

        if (!matchesSearch) return false;
      }

      // Condition filter
      if (filters.condition && unit.condition !== filters.condition) {
        return false;
      }

      // Type filter
      if (filters.type && unit.type !== filters.type) {
        return false;
      }

      // Status filter
      if (filters.status && unit.status !== filters.status) {
        return false;
      }

      // Make filter
      if (filters.make && unit.make !== filters.make) {
        return false;
      }

      // Price range filters
      if (filters.minPrice && unit.salePrice < filters.minPrice) {
        return false;
      }
      if (filters.maxPrice && unit.salePrice > filters.maxPrice) {
        return false;
      }

      // Year range filters
      if (filters.minYear && unit.year < filters.minYear) {
        return false;
      }
      if (filters.maxYear && unit.year > filters.maxYear) {
        return false;
      }

      return true;
    });
  };

  // Create new unit
  const createUnit = (data: UnitFormData): Unit => {
    const now = new Date().toISOString();
    const newUnit: Unit = {
      ...data,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    };

    setUnits([...units, newUnit]);
    return newUnit;
  };

  // Update unit
  const updateUnit = (id: string, data: Partial<UnitFormData>): Unit | null => {
    const unitIndex = units.findIndex(u => u.id === id);
    if (unitIndex === -1) return null;

    const updatedUnit: Unit = {
      ...units[unitIndex],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    const newUnits = [...units];
    newUnits[unitIndex] = updatedUnit;
    setUnits(newUnits);

    return updatedUnit;
  };

  // Delete unit
  const deleteUnit = (id: string): boolean => {
    const unitExists = units.some(u => u.id === id);
    if (!unitExists) return false;

    setUnits(units.filter(u => u.id !== id));
    return true;
  };

  // Get units by status
  const getUnitsByStatus = (status: Unit['status']): Unit[] => {
    return units.filter(u => u.status === status);
  };

  // Get available makes (for filter dropdown)
  const getAvailableMakes = (): string[] => {
    const makes = new Set(units.map(u => u.make));
    return Array.from(makes).sort();
  };

  return {
    units,
    isInitialized,
    getAllUnits,
    getUnitById,
    filterUnits,
    createUnit,
    updateUnit,
    deleteUnit,
    getUnitsByStatus,
    getAvailableMakes,
  };
}
