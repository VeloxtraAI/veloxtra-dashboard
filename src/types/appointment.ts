import { BaseEntity } from './index';

// Appointment status
export type AppointmentStatus = 'scheduled' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled' | 'no-show';

// Service type
export type ServiceType =
  | 'oil-change'
  | 'tire-rotation'
  | 'brake-service'
  | 'inspection'
  | 'diagnostic'
  | 'repair'
  | 'maintenance'
  | 'recall'
  | 'warranty'
  | 'other';

// Priority level
export type PriorityLevel = 'low' | 'normal' | 'high' | 'urgent';

// Customer info
export interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  address?: string;
}

// Vehicle info for appointment
export interface AppointmentVehicle {
  make: string;
  model: string;
  year: number;
  vin?: string;
  mileage: number;
  unitId?: string; // Link to Unit if exists
}

// Service appointment entity
export interface ServiceAppointment extends BaseEntity {
  // Customer
  customer: CustomerInfo;

  // Vehicle
  vehicle: AppointmentVehicle;

  // Appointment details
  appointmentDate: string; // ISO date string
  appointmentTime: string; // HH:mm format
  duration: number; // in minutes
  serviceType: ServiceType;
  priority: PriorityLevel;

  // Service details
  description: string;
  requestedServices: string[];
  estimatedCost?: number;

  // Technician assignment
  assignedTechnician?: string;
  technicianNotes?: string;

  // Status and tracking
  status: AppointmentStatus;
  completedAt?: string;
  notes?: string;
}

// Appointment filter params
export interface AppointmentFilters {
  search?: string;
  status?: AppointmentStatus;
  serviceType?: ServiceType;
  priority?: PriorityLevel;
  startDate?: string;
  endDate?: string;
  assignedTechnician?: string;
}

// Appointment form data (for create/update)
export type AppointmentFormData = Omit<ServiceAppointment, 'id' | 'createdAt' | 'updatedAt'>;
