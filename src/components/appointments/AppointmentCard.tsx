'use client';

import { useRouter } from 'next/navigation';
import { ServiceAppointment } from '@/types/appointment';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { formatDate, formatPhoneNumber, formatCurrency } from '@/lib/utils';
import { STATUS_COLORS } from '@/lib/constants';
import { Calendar, Clock, User, Car, Wrench, DollarSign, Eye, Pencil } from 'lucide-react';

interface AppointmentCardProps {
  appointment: ServiceAppointment;
}

export function AppointmentCard({ appointment }: AppointmentCardProps) {
  const router = useRouter();

  // Get today's date for highlighting
  const today = new Date().toISOString().split('T')[0];
  const isToday = appointment.appointmentDate === today;
  const isUrgent = appointment.priority === 'urgent';

  // Format duration
  const formatDuration = (minutes: number) => {
    if (minutes < 60) {
      return `${minutes} min`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (mins === 0) {
      return `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
    }
    return `${hours} ${hours === 1 ? 'hour' : 'hours'} ${mins} min`;
  };

  const serviceTypeLabel = appointment.serviceType
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  const statusLabel = appointment.status
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return (
    <Card
      className={`hover:shadow-lg transition-shadow cursor-pointer ${
        isUrgent && isToday
          ? 'border-danger-500 border-2 bg-danger-50'
          : isUrgent
          ? 'border-danger-300 border-2 bg-danger-50/50'
          : isToday
          ? 'border-primary-500 border-2 bg-primary-50'
          : ''
      }`}
      onClick={() => router.push(`/appointments/${appointment.id}`)}
    >
      <div className="space-y-4">
        {/* Header: Date & Time */}
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-gray-400" />
              <span className={`text-lg font-semibold ${isToday ? 'text-primary-600' : ''}`}>
                {formatDate(appointment.appointmentDate, 'MMM dd, yyyy')}
              </span>
              {isToday && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border bg-primary-100 text-primary-700 border-primary-300">
                  Today
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 ml-7">
              <Clock className="h-4 w-4 text-gray-400" />
              <span className={`text-sm ${isUrgent ? 'text-danger-600 font-medium' : 'text-gray-600'}`}>
                {appointment.appointmentTime} ({formatDuration(appointment.duration)})
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <Badge variant={appointment.priority}>
              {appointment.priority.charAt(0).toUpperCase() + appointment.priority.slice(1)}
            </Badge>
          </div>
        </div>

        {/* Customer Info */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-gray-400" />
            <span className="font-medium text-gray-900">{appointment.customer.name}</span>
          </div>
          <div className="ml-6 text-sm text-gray-600">
            {formatPhoneNumber(appointment.customer.phone)}
          </div>
        </div>

        {/* Vehicle Info */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Car className="h-4 w-4 text-gray-400" />
            <span className="font-medium text-gray-900">
              {appointment.vehicle.year} {appointment.vehicle.make} {appointment.vehicle.model}
            </span>
          </div>
          {appointment.vehicle.vin && (
            <div className="ml-6 text-xs text-gray-500 font-mono">
              VIN: {appointment.vehicle.vin}
            </div>
          )}
          <div className="ml-6 text-sm text-gray-600">
            Mileage: {appointment.vehicle.mileage.toLocaleString()} miles
          </div>
        </div>

        {/* Service Type */}
        <div className="flex items-center gap-2">
          <Wrench className="h-4 w-4 text-gray-400" />
          <span className="text-sm text-gray-700">{serviceTypeLabel}</span>
        </div>

        {/* Estimated Cost */}
        {appointment.estimatedCost && (
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-gray-400" />
            <span className="text-sm font-medium text-gray-900">
              {formatCurrency(appointment.estimatedCost)}
            </span>
          </div>
        )}

        {/* Assigned Technician */}
        {appointment.assignedTechnician && (
          <div className="text-sm text-gray-600">
            <span className="font-medium">Technician:</span> {appointment.assignedTechnician}
          </div>
        )}

        {/* Status & Actions */}
        <div className="flex justify-between items-center pt-3 border-t border-gray-200">
          <Badge variant={appointment.status}>
            {statusLabel}
          </Badge>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={(e) => {
                e.stopPropagation();
                router.push(`/appointments/${appointment.id}`);
              }}
            >
              <Eye className="h-4 w-4 mr-1" />
              View
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={(e) => {
                e.stopPropagation();
                router.push(`/appointments/${appointment.id}/edit`);
              }}
            >
              <Pencil className="h-4 w-4 mr-1" />
              Edit
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
