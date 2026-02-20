'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppointments } from '@/hooks/useAppointments';
import { useToast } from '@/hooks/useToast';
import { AppointmentFilters } from '@/components/appointments/AppointmentFilters';
import { AppointmentTable } from '@/components/appointments/AppointmentTable';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Toast from '@/components/ui/Toast';
import { AppointmentFilters as AppointmentFiltersType } from '@/types/appointment';
import { Plus, Calendar, Clock, Activity } from 'lucide-react';

export default function AppointmentsPage() {
  const router = useRouter();
  const {
    filterAppointments,
    deleteAppointment,
    getTodayAppointments,
    getUpcomingAppointments,
    getAppointmentsByStatus,
  } = useAppointments();
  const { toasts, success, error, removeToast } = useToast();
  const [filters, setFilters] = useState<AppointmentFiltersType>({});

  const appointments = filterAppointments(filters);
  const todayAppointments = getTodayAppointments();
  const upcomingAppointments = getUpcomingAppointments();
  const inProgressAppointments = getAppointmentsByStatus('in-progress');

  const handleFiltersChange = (newFilters: AppointmentFiltersType) => {
    setFilters(newFilters);
  };

  const handleDelete = (id: string) => {
    const deleted = deleteAppointment(id);
    if (deleted) {
      success('Appointment deleted successfully');
    } else {
      error('Failed to delete appointment');
    }
  };

  const handleAddNew = () => {
    router.push('/appointments/new');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Appointments</h1>
          <p className="text-gray-500 mt-1">
            Manage service appointments and schedules
          </p>
        </div>
        <Button onClick={handleAddNew}>
          <Plus className="h-4 w-4 mr-2" />
          Add New Appointment
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-600">Today's Appointments</p>
              <p className="text-3xl font-bold text-primary-900 mt-2">
                {todayAppointments.length}
              </p>
            </div>
            <div className="p-3 bg-primary-500 rounded-lg">
              <Calendar className="h-6 w-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-success-50 to-success-100 border-success-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-success-600">Upcoming Appointments</p>
              <p className="text-3xl font-bold text-success-900 mt-2">
                {upcomingAppointments.length}
              </p>
            </div>
            <div className="p-3 bg-success-500 rounded-lg">
              <Clock className="h-6 w-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-warning-50 to-warning-100 border-warning-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-warning-600">In Progress</p>
              <p className="text-3xl font-bold text-warning-900 mt-2">
                {inProgressAppointments.length}
              </p>
            </div>
            <div className="p-3 bg-warning-500 rounded-lg">
              <Activity className="h-6 w-6 text-white" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <AppointmentFilters onFiltersChange={handleFiltersChange} />

      {/* Results Count */}
      <div className="text-sm text-gray-600">
        Showing {appointments.length} {appointments.length === 1 ? 'appointment' : 'appointments'}
      </div>

      {/* Appointments Table */}
      <AppointmentTable appointments={appointments} onDelete={handleDelete} />

      {/* Toast Notifications */}
      <div className="fixed bottom-4 right-4 space-y-2 z-50">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            toast={toast}
            onClose={removeToast}
          />
        ))}
      </div>
    </div>
  );
}
