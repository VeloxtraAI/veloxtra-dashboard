'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { useAppointments } from '@/hooks/useAppointments';
import { useToast } from '@/hooks/useToast';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Toast from '@/components/ui/Toast';
import { STATUS_COLORS } from '@/lib/constants';
import {
  formatDate,
  formatDateTime,
  formatPhoneNumber,
  formatCurrency,
  formatVIN,
} from '@/lib/utils';
import {
  ArrowLeft,
  Pencil,
  Trash2,
  User,
  Mail,
  Phone,
  MapPin,
  Car,
  Calendar,
  Clock,
  Wrench,
  DollarSign,
  UserCog,
  FileText,
  AlertCircle,
} from 'lucide-react';

export default function AppointmentDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const { getAppointmentById, deleteAppointment, updateAppointment } = useAppointments();
  const { toasts, success, error, removeToast } = useToast();

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [statusChangeModalOpen, setStatusChangeModalOpen] = useState(false);
  const [newStatus, setNewStatus] = useState('');

  const appointment = getAppointmentById(id);

  if (!appointment) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Appointment Not Found</h2>
        <p className="text-gray-500 mb-6">
          The appointment you're looking for doesn't exist or has been deleted.
        </p>
        <Link href="/appointments">
          <Button>Back to Appointments</Button>
        </Link>
      </div>
    );
  }

  const handleEdit = () => {
    router.push(`/appointments/${id}/edit`);
  };

  const handleDelete = () => {
    const deleted = deleteAppointment(id);
    if (deleted) {
      success('Appointment deleted successfully');
      setTimeout(() => {
        router.push('/appointments');
      }, 500);
    } else {
      error('Failed to delete appointment');
    }
    setDeleteModalOpen(false);
  };

  const handleStatusChange = (status: string) => {
    setNewStatus(status);
    setStatusChangeModalOpen(true);
  };

  const confirmStatusChange = () => {
    const updated = updateAppointment(id, { status: newStatus as any });
    if (updated) {
      success(`Appointment status changed to ${newStatus}`);
    } else {
      error('Failed to update appointment status');
    }
    setStatusChangeModalOpen(false);
  };

  // Format duration
  const formatDuration = (minutes: number) => {
    if (minutes < 60) {
      return `${minutes} minutes`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (mins === 0) {
      return `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
    }
    return `${hours} ${hours === 1 ? 'hour' : 'hours'} ${mins} minutes`;
  };

  const serviceTypeLabel = appointment.serviceType
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  const statusLabel = appointment.status
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  // Check if today
  const today = new Date().toISOString().split('T')[0];
  const isToday = appointment.appointmentDate === today;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/appointments"
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Appointments
        </Link>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Appointment Details
            </h1>
            <p className="text-gray-500 mt-1">
              {isToday && <span className="text-primary-600 font-medium">Today - </span>}
              {formatDate(appointment.appointmentDate, 'EEEE, MMMM dd, yyyy')} at{' '}
              {appointment.appointmentTime}
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleEdit}>
              <Pencil className="h-4 w-4 mr-2" />
              Edit
            </Button>
            <Button variant="danger" onClick={() => setDeleteModalOpen(true)}>
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </Button>
          </div>
        </div>
      </div>

      {/* Status & Priority */}
      <div className="flex gap-3">
        <Badge variant={appointment.status}>
          {statusLabel}
        </Badge>
        <Badge variant={appointment.priority}>
          {appointment.priority.charAt(0).toUpperCase() + appointment.priority.slice(1)} Priority
        </Badge>
      </div>

      {/* Quick Status Change Actions */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="flex flex-wrap gap-2">
          {appointment.status === 'scheduled' && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleStatusChange('confirmed')}
            >
              Confirm Appointment
            </Button>
          )}
          {(appointment.status === 'scheduled' || appointment.status === 'confirmed') && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleStatusChange('in-progress')}
            >
              Start Service
            </Button>
          )}
          {appointment.status === 'in-progress' && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleStatusChange('completed')}
            >
              Mark as Completed
            </Button>
          )}
          {appointment.status !== 'cancelled' && appointment.status !== 'completed' && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleStatusChange('cancelled')}
              className="text-danger-600 hover:bg-danger-50"
            >
              Cancel Appointment
            </Button>
          )}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Customer Information */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <User className="h-5 w-5 text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-900">Customer Information</h3>
          </div>
          <div className="space-y-3">
            <div>
              <div className="text-sm text-gray-500">Name</div>
              <div className="font-medium text-gray-900">{appointment.customer.name}</div>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-gray-400" />
              <a
                href={`mailto:${appointment.customer.email}`}
                className="text-primary-600 hover:underline"
              >
                {appointment.customer.email}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-gray-400" />
              <a
                href={`tel:${appointment.customer.phone}`}
                className="text-primary-600 hover:underline"
              >
                {formatPhoneNumber(appointment.customer.phone)}
              </a>
            </div>
            {appointment.customer.address && (
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-gray-400 mt-1" />
                <div className="text-gray-700">{appointment.customer.address}</div>
              </div>
            )}
          </div>
        </Card>

        {/* Vehicle Information */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Car className="h-5 w-5 text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-900">Vehicle Information</h3>
          </div>
          <div className="space-y-3">
            <div>
              <div className="text-sm text-gray-500">Vehicle</div>
              <div className="font-medium text-gray-900">
                {appointment.vehicle.year} {appointment.vehicle.make} {appointment.vehicle.model}
              </div>
            </div>
            {appointment.vehicle.vin && (
              <div>
                <div className="text-sm text-gray-500">VIN</div>
                <div className="font-mono text-gray-900">{formatVIN(appointment.vehicle.vin)}</div>
              </div>
            )}
            <div>
              <div className="text-sm text-gray-500">Mileage</div>
              <div className="text-gray-900">
                {appointment.vehicle.mileage.toLocaleString()} miles
              </div>
            </div>
            {appointment.vehicle.unitId && (
              <div>
                <div className="text-sm text-gray-500">Linked Unit</div>
                <Link
                  href={`/units/${appointment.vehicle.unitId}`}
                  className="text-primary-600 hover:underline"
                >
                  View Unit Details
                </Link>
              </div>
            )}
          </div>
        </Card>

        {/* Appointment Details */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="h-5 w-5 text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-900">Appointment Details</h3>
          </div>
          <div className="space-y-3">
            <div>
              <div className="text-sm text-gray-500">Date & Time</div>
              <div className="font-medium text-gray-900">
                {formatDate(appointment.appointmentDate, 'EEEE, MMMM dd, yyyy')}
              </div>
              <div className="text-gray-700">{appointment.appointmentTime}</div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-gray-400" />
              <div>
                <span className="text-sm text-gray-500">Duration: </span>
                <span className="text-gray-900">{formatDuration(appointment.duration)}</span>
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Service Type</div>
              <div className="text-gray-900">{serviceTypeLabel}</div>
            </div>
          </div>
        </Card>

        {/* Service Details */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Wrench className="h-5 w-5 text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-900">Service Details</h3>
          </div>
          <div className="space-y-3">
            <div>
              <div className="text-sm text-gray-500">Description</div>
              <div className="text-gray-900">{appointment.description}</div>
            </div>
            {appointment.requestedServices.length > 0 && (
              <div>
                <div className="text-sm text-gray-500 mb-2">Requested Services</div>
                <ul className="list-disc list-inside space-y-1">
                  {appointment.requestedServices.map((service, index) => (
                    <li key={index} className="text-gray-900">
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {appointment.estimatedCost && (
              <div className="flex items-center gap-2 pt-2 border-t border-gray-200">
                <DollarSign className="h-4 w-4 text-gray-400" />
                <div>
                  <span className="text-sm text-gray-500">Estimated Cost: </span>
                  <span className="text-lg font-semibold text-gray-900">
                    {formatCurrency(appointment.estimatedCost)}
                  </span>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Assignment */}
      {(appointment.assignedTechnician || appointment.technicianNotes) && (
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <UserCog className="h-5 w-5 text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-900">Assignment</h3>
          </div>
          <div className="space-y-3">
            {appointment.assignedTechnician && (
              <div>
                <div className="text-sm text-gray-500">Assigned Technician</div>
                <div className="font-medium text-gray-900">{appointment.assignedTechnician}</div>
              </div>
            )}
            {appointment.technicianNotes && (
              <div>
                <div className="text-sm text-gray-500">Technician Notes</div>
                <div className="text-gray-900 whitespace-pre-wrap">
                  {appointment.technicianNotes}
                </div>
              </div>
            )}
          </div>
        </Card>
      )}

      {/* Additional Notes */}
      {appointment.notes && (
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <FileText className="h-5 w-5 text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-900">Additional Notes</h3>
          </div>
          <div className="text-gray-900 whitespace-pre-wrap">{appointment.notes}</div>
        </Card>
      )}

      {/* Metadata */}
      <Card className="bg-gray-50">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-500">Created: </span>
            <span className="text-gray-900">{formatDateTime(appointment.createdAt)}</span>
          </div>
          <div>
            <span className="text-gray-500">Last Updated: </span>
            <span className="text-gray-900">{formatDateTime(appointment.updatedAt)}</span>
          </div>
          {appointment.completedAt && (
            <div>
              <span className="text-gray-500">Completed: </span>
              <span className="text-gray-900">{formatDateTime(appointment.completedAt)}</span>
            </div>
          )}
        </div>
      </Card>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Appointment"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Are you sure you want to delete this appointment for{' '}
            <strong>{appointment.customer.name}</strong>?
          </p>
          <p className="text-sm text-gray-500">This action cannot be undone.</p>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => setDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Delete Appointment
            </Button>
          </div>
        </div>
      </Modal>

      {/* Status Change Confirmation Modal */}
      <Modal
        isOpen={statusChangeModalOpen}
        onClose={() => setStatusChangeModalOpen(false)}
        title="Change Appointment Status"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Are you sure you want to change the status to{' '}
            <strong>
              {newStatus
                .split('-')
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ')}
            </strong>
            ?
          </p>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => setStatusChangeModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={confirmStatusChange}>
              Confirm
            </Button>
          </div>
        </div>
      </Modal>

      {/* Toast Notifications */}
      <div className="fixed bottom-4 right-4 space-y-2 z-50">
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onClose={removeToast} />
        ))}
      </div>
    </div>
  );
}
