import { BaseEntity, Status } from './index';

// Part category
export type PartCategory =
  | 'engine'
  | 'transmission'
  | 'brakes'
  | 'suspension'
  | 'electrical'
  | 'body'
  | 'interior'
  | 'exterior'
  | 'wheels-tires'
  | 'fluids'
  | 'filters'
  | 'accessories';

// Part condition
export type PartCondition = 'new' | 'used' | 'refurbished' | 'oem' | 'aftermarket';

// Part entity
export interface Part extends BaseEntity {
  // Identification
  partNumber: string;
  name: string;

  // Classification
  category: PartCategory;
  condition: PartCondition;

  // Description
  description?: string;
  manufacturer: string;

  // Inventory
  inStock: number;
  reserved: number;
  available: number; // calculated: inStock - reserved
  reorderLevel: number;
  reorderQuantity: number;

  // Pricing
  cost: number;
  price: number;

  // Storage
  location: string;
  binLocation?: string;

  // Compatibility
  compatibleMakes?: string[];
  compatibleModels?: string[];
  compatibleYears?: number[];

  // Details
  status: Status;
  notes?: string;
}

// Part filter params
export interface PartFilters {
  search?: string;
  category?: PartCategory;
  condition?: PartCondition;
  status?: Status;
  inStock?: boolean;
  lowStock?: boolean;
  manufacturer?: string;
}

// Part form data (for create/update)
export type PartFormData = Omit<Part, 'id' | 'createdAt' | 'updatedAt' | 'available'>;
