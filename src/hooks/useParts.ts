'use client';

import { useLocalStorage } from './useLocalStorage';
import { Part, PartFilters, PartFormData } from '@/types/part';
import { getParts as getMockParts } from '@/lib/mockData';
import { generateId } from '@/lib/utils';

export function useParts() {
  const [parts, setParts, isInitialized] = useLocalStorage<Part[]>('veloxtra-parts', getMockParts());

  // Get all parts
  const getAllParts = (): Part[] => {
    return parts;
  };

  // Get part by ID
  const getPartById = (id: string): Part | undefined => {
    return parts.find(part => part.id === id);
  };

  // Filter parts
  const filterParts = (filters: PartFilters): Part[] => {
    return parts.filter(part => {
      // Search filter (searches across multiple fields)
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          part.name.toLowerCase().includes(searchLower) ||
          part.partNumber.toLowerCase().includes(searchLower) ||
          part.manufacturer.toLowerCase().includes(searchLower) ||
          (part.description && part.description.toLowerCase().includes(searchLower));

        if (!matchesSearch) return false;
      }

      // Category filter
      if (filters.category && part.category !== filters.category) {
        return false;
      }

      // Condition filter
      if (filters.condition && part.condition !== filters.condition) {
        return false;
      }

      // Status filter
      if (filters.status && part.status !== filters.status) {
        return false;
      }

      // Manufacturer filter
      if (filters.manufacturer && part.manufacturer !== filters.manufacturer) {
        return false;
      }

      // In stock filter
      if (filters.inStock !== undefined && filters.inStock) {
        if (part.available <= 0) return false;
      }

      // Low stock filter
      if (filters.lowStock !== undefined && filters.lowStock) {
        if (part.available > part.reorderLevel) return false;
      }

      return true;
    });
  };

  // Create new part
  const createPart = (data: PartFormData): Part => {
    const now = new Date().toISOString();
    const available = data.inStock - data.reserved;

    const newPart: Part = {
      ...data,
      id: generateId(),
      available,
      createdAt: now,
      updatedAt: now,
    };

    setParts([...parts, newPart]);
    return newPart;
  };

  // Update part
  const updatePart = (id: string, data: Partial<PartFormData>): Part | null => {
    const partIndex = parts.findIndex(p => p.id === id);
    if (partIndex === -1) return null;

    const updatedPart: Part = {
      ...parts[partIndex],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    // Recalculate available quantity
    updatedPart.available = updatedPart.inStock - updatedPart.reserved;

    const newParts = [...parts];
    newParts[partIndex] = updatedPart;
    setParts(newParts);

    return updatedPart;
  };

  // Delete part
  const deletePart = (id: string): boolean => {
    const partExists = parts.some(p => p.id === id);
    if (!partExists) return false;

    setParts(parts.filter(p => p.id !== id));
    return true;
  };

  // Get low stock parts (available <= reorder level)
  const getLowStockParts = (): Part[] => {
    return parts.filter(p => p.available <= p.reorderLevel);
  };

  // Get parts by category
  const getPartsByCategory = (category: Part['category']): Part[] => {
    return parts.filter(p => p.category === category);
  };

  // Get available manufacturers (for filter dropdown)
  const getAvailableManufacturers = (): string[] => {
    const manufacturers = new Set(parts.map(p => p.manufacturer));
    return Array.from(manufacturers).sort();
  };

  return {
    parts,
    isInitialized,
    getAllParts,
    getPartById,
    filterParts,
    createPart,
    updatePart,
    deletePart,
    getLowStockParts,
    getPartsByCategory,
    getAvailableManufacturers,
  };
}
