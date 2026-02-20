import { BaseEntity, Status } from './index';

// Vehicle condition types
export type VehicleCondition = 'new' | 'used' | 'certified';

// Vehicle type
export type VehicleType = 'sedan' | 'suv' | 'truck' | 'coupe' | 'convertible' | 'van' | 'wagon' | 'hatchback';

// Fuel type
export type FuelType = 'gasoline' | 'diesel' | 'electric' | 'hybrid' | 'plug-in-hybrid';

// Transmission type
export type TransmissionType = 'automatic' | 'manual' | 'cvt' | 'dual-clutch';

// Drive type
export type DriveType = 'fwd' | 'rwd' | 'awd' | '4wd';

// Unit (Vehicle) entity
export interface Unit extends BaseEntity {
  // Identification
  vin: string;
  stockNumber: string;

  // Basic info
  make: string;
  model: string;
  year: number;
  trim?: string;

  // Classification
  condition: VehicleCondition;
  type: VehicleType;

  // Specifications
  mileage: number;
  exteriorColor: string;
  interiorColor: string;
  fuelType: FuelType;
  transmission: TransmissionType;
  drivetrain: DriveType;
  engine: string;

  // Pricing
  msrp: number;
  salePrice: number;

  // Details
  status: Status;
  location: string;
  features: string[];
  description?: string;
  images?: string[];
}

// Unit filter params
export interface UnitFilters {
  search?: string;
  condition?: VehicleCondition;
  type?: VehicleType;
  status?: Status;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  make?: string;
}

// Unit form data (for create/update)
export type UnitFormData = Omit<Unit, 'id' | 'createdAt' | 'updatedAt'>;
