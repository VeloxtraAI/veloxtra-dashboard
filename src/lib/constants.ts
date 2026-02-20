import {
  LayoutDashboard,
  Car,
  Package,
  Calendar,
  type LucideIcon,
} from 'lucide-react';

// Navigation items
export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Units',
    href: '/units',
    icon: Car,
  },
  {
    label: 'Parts',
    href: '/parts',
    icon: Package,
  },
  {
    label: 'Appointments',
    href: '/appointments',
    icon: Calendar,
  },
];

// Status color mappings for badges
export const STATUS_COLORS = {
  // General status
  active: 'bg-success-100 text-success-700 border-success-300',
  inactive: 'bg-gray-100 text-gray-700 border-gray-300',
  archived: 'bg-gray-100 text-gray-500 border-gray-300',

  // Appointment status
  scheduled: 'bg-blue-100 text-blue-700 border-blue-300',
  confirmed: 'bg-success-100 text-success-700 border-success-300',
  'in-progress': 'bg-warning-100 text-warning-700 border-warning-300',
  completed: 'bg-success-100 text-success-700 border-success-300',
  cancelled: 'bg-danger-100 text-danger-700 border-danger-300',
  'no-show': 'bg-gray-100 text-gray-700 border-gray-300',

  // Priority levels
  low: 'bg-gray-100 text-gray-700 border-gray-300',
  normal: 'bg-blue-100 text-blue-700 border-blue-300',
  high: 'bg-warning-100 text-warning-700 border-warning-300',
  urgent: 'bg-danger-100 text-danger-700 border-danger-300',

  // Stock status
  'in-stock': 'bg-success-100 text-success-700 border-success-300',
  'low-stock': 'bg-warning-100 text-warning-700 border-warning-300',
  'out-of-stock': 'bg-danger-100 text-danger-700 border-danger-300',
} as const;

// Vehicle dropdown options
export const VEHICLE_CONDITIONS = [
  { value: 'new', label: 'New' },
  { value: 'used', label: 'Used' },
  { value: 'certified', label: 'Certified Pre-Owned' },
] as const;

export const VEHICLE_TYPES = [
  { value: 'sedan', label: 'Sedan' },
  { value: 'suv', label: 'SUV' },
  { value: 'truck', label: 'Truck' },
  { value: 'coupe', label: 'Coupe' },
  { value: 'convertible', label: 'Convertible' },
  { value: 'van', label: 'Van' },
  { value: 'wagon', label: 'Wagon' },
  { value: 'hatchback', label: 'Hatchback' },
] as const;

export const FUEL_TYPES = [
  { value: 'gasoline', label: 'Gasoline' },
  { value: 'diesel', label: 'Diesel' },
  { value: 'electric', label: 'Electric' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'plug-in-hybrid', label: 'Plug-in Hybrid' },
] as const;

export const TRANSMISSION_TYPES = [
  { value: 'automatic', label: 'Automatic' },
  { value: 'manual', label: 'Manual' },
  { value: 'cvt', label: 'CVT' },
  { value: 'dual-clutch', label: 'Dual-Clutch' },
] as const;

export const DRIVE_TYPES = [
  { value: 'fwd', label: 'FWD (Front-Wheel Drive)' },
  { value: 'rwd', label: 'RWD (Rear-Wheel Drive)' },
  { value: 'awd', label: 'AWD (All-Wheel Drive)' },
  { value: '4wd', label: '4WD (Four-Wheel Drive)' },
] as const;

// Part dropdown options
export const PART_CATEGORIES = [
  { value: 'engine', label: 'Engine' },
  { value: 'transmission', label: 'Transmission' },
  { value: 'brakes', label: 'Brakes' },
  { value: 'suspension', label: 'Suspension' },
  { value: 'electrical', label: 'Electrical' },
  { value: 'body', label: 'Body' },
  { value: 'interior', label: 'Interior' },
  { value: 'exterior', label: 'Exterior' },
  { value: 'wheels-tires', label: 'Wheels & Tires' },
  { value: 'fluids', label: 'Fluids' },
  { value: 'filters', label: 'Filters' },
  { value: 'accessories', label: 'Accessories' },
] as const;

export const PART_CONDITIONS = [
  { value: 'new', label: 'New' },
  { value: 'used', label: 'Used' },
  { value: 'refurbished', label: 'Refurbished' },
  { value: 'oem', label: 'OEM' },
  { value: 'aftermarket', label: 'Aftermarket' },
] as const;

// Appointment dropdown options
export const SERVICE_TYPES = [
  { value: 'oil-change', label: 'Oil Change' },
  { value: 'tire-rotation', label: 'Tire Rotation' },
  { value: 'brake-service', label: 'Brake Service' },
  { value: 'inspection', label: 'Inspection' },
  { value: 'diagnostic', label: 'Diagnostic' },
  { value: 'repair', label: 'Repair' },
  { value: 'maintenance', label: 'Maintenance' },
  { value: 'recall', label: 'Recall' },
  { value: 'warranty', label: 'Warranty' },
  { value: 'other', label: 'Other' },
] as const;

export const APPOINTMENT_STATUSES = [
  { value: 'scheduled', label: 'Scheduled' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'no-show', label: 'No Show' },
] as const;

export const PRIORITY_LEVELS = [
  { value: 'low', label: 'Low' },
  { value: 'normal', label: 'Normal' },
  { value: 'high', label: 'High' },
  { value: 'urgent', label: 'Urgent' },
] as const;

// General status
export const STATUSES = [
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
  { value: 'archived', label: 'Archived' },
] as const;
