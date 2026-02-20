'use client';

import { useLocalStorage } from './useLocalStorage';
import { ServiceAppointment, AppointmentFilters, AppointmentFormData } from '@/types/appointment';
import { getAppointments as getMockAppointments } from '@/lib/mockData';
import { generateId } from '@/lib/utils';

export function useAppointments() {
  const [appointments, setAppointments, isInitialized] = useLocalStorage<ServiceAppointment[]>(
    'veloxtra-appointments',
    getMockAppointments()
  );

  // Get all appointments
  const getAllAppointments = (): ServiceAppointment[] => {
    return appointments;
  };

  // Get appointment by ID
  const getAppointmentById = (id: string): ServiceAppointment | undefined => {
    return appointments.find(appointment => appointment.id === id);
  };

  // Filter appointments
  const filterAppointments = (filters: AppointmentFilters): ServiceAppointment[] => {
    return appointments.filter(appointment => {
      // Search filter (searches across customer name, vehicle, phone)
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          appointment.customer.name.toLowerCase().includes(searchLower) ||
          appointment.customer.email.toLowerCase().includes(searchLower) ||
          appointment.customer.phone.includes(searchLower) ||
          appointment.vehicle.make.toLowerCase().includes(searchLower) ||
          appointment.vehicle.model.toLowerCase().includes(searchLower) ||
          (appointment.vehicle.vin && appointment.vehicle.vin.toLowerCase().includes(searchLower));

        if (!matchesSearch) return false;
      }

      // Status filter
      if (filters.status && appointment.status !== filters.status) {
        return false;
      }

      // Service type filter
      if (filters.serviceType && appointment.serviceType !== filters.serviceType) {
        return false;
      }

      // Priority filter
      if (filters.priority && appointment.priority !== filters.priority) {
        return false;
      }

      // Assigned technician filter
      if (filters.assignedTechnician && appointment.assignedTechnician !== filters.assignedTechnician) {
        return false;
      }

      // Date range filters
      if (filters.startDate && appointment.appointmentDate < filters.startDate) {
        return false;
      }
      if (filters.endDate && appointment.appointmentDate > filters.endDate) {
        return false;
      }

      return true;
    });
  };

  // Create new appointment
  const createAppointment = (data: AppointmentFormData): ServiceAppointment => {
    const now = new Date().toISOString();
    const newAppointment: ServiceAppointment = {
      ...data,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    };

    setAppointments([...appointments, newAppointment]);
    return newAppointment;
  };

  // Update appointment
  const updateAppointment = (id: string, data: Partial<AppointmentFormData>): ServiceAppointment | null => {
    const appointmentIndex = appointments.findIndex(a => a.id === id);
    if (appointmentIndex === -1) return null;

    const updatedAppointment: ServiceAppointment = {
      ...appointments[appointmentIndex],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    // If status changed to completed, set completedAt
    if (data.status === 'completed' && !updatedAppointment.completedAt) {
      updatedAppointment.completedAt = new Date().toISOString();
    }

    const newAppointments = [...appointments];
    newAppointments[appointmentIndex] = updatedAppointment;
    setAppointments(newAppointments);

    return updatedAppointment;
  };

  // Delete appointment
  const deleteAppointment = (id: string): boolean => {
    const appointmentExists = appointments.some(a => a.id === id);
    if (!appointmentExists) return false;

    setAppointments(appointments.filter(a => a.id !== id));
    return true;
  };

  // Get today's appointments
  const getTodayAppointments = (): ServiceAppointment[] => {
    const today = new Date().toISOString().split('T')[0];
    return appointments.filter(a => a.appointmentDate === today);
  };

  // Get upcoming appointments (today and future, scheduled or confirmed)
  const getUpcomingAppointments = (): ServiceAppointment[] => {
    const today = new Date().toISOString().split('T')[0];
    return appointments
      .filter(
        a =>
          a.appointmentDate >= today &&
          (a.status === 'scheduled' || a.status === 'confirmed' || a.status === 'in-progress')
      )
      .sort((a, b) => {
        // Sort by date then time
        if (a.appointmentDate !== b.appointmentDate) {
          return a.appointmentDate.localeCompare(b.appointmentDate);
        }
        return a.appointmentTime.localeCompare(b.appointmentTime);
      });
  };

  // Get appointments by status
  const getAppointmentsByStatus = (status: ServiceAppointment['status']): ServiceAppointment[] => {
    return appointments.filter(a => a.status === status);
  };

  // Get appointments by date
  const getAppointmentsByDate = (date: string): ServiceAppointment[] => {
    return appointments.filter(a => a.appointmentDate === date);
  };

  // Get available technicians (for filter/assignment dropdown)
  const getAvailableTechnicians = (): string[] => {
    const technicians = new Set(
      appointments.filter(a => a.assignedTechnician).map(a => a.assignedTechnician as string)
    );
    return Array.from(technicians).sort();
  };

  return {
    appointments,
    isInitialized,
    getAllAppointments,
    getAppointmentById,
    filterAppointments,
    createAppointment,
    updateAppointment,
    deleteAppointment,
    getTodayAppointments,
    getUpcomingAppointments,
    getAppointmentsByStatus,
    getAppointmentsByDate,
    getAvailableTechnicians,
  };
}
