'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ServiceAppointment } from '@/types/appointment';
import { Table, TableHeader, TableHeaderCell, TableBody, TableRow, TableCell } from '@/components/ui/Table';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { formatDate, formatPhoneNumber } from '@/lib/utils';
import { STATUS_COLORS } from '@/lib/constants';
import { Eye, Pencil, Trash2, ChevronUp, ChevronDown } from 'lucide-react';

interface AppointmentTableProps {
  appointments: ServiceAppointment[];
  onDelete: (id: string) => void;
}

type SortField = 'appointmentDate' | 'customerName' | 'priority';
type SortDirection = 'asc' | 'desc';

export function AppointmentTable({ appointments, onDelete }: AppointmentTableProps) {
  const router = useRouter();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [appointmentToDelete, setAppointmentToDelete] = useState<ServiceAppointment | null>(null);
  const [sortField, setSortField] = useState<SortField>('appointmentDate');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  // Get today's date for highlighting
  const today = new Date().toISOString().split('T')[0];

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Sort appointments
  const sortedAppointments = [...appointments].sort((a, b) => {
    let compareResult = 0;

    if (sortField === 'appointmentDate') {
      // Sort by date, then by time
      if (a.appointmentDate !== b.appointmentDate) {
        compareResult = a.appointmentDate.localeCompare(b.appointmentDate);
      } else {
        compareResult = a.appointmentTime.localeCompare(b.appointmentTime);
      }
    } else if (sortField === 'customerName') {
      compareResult = a.customer.name.localeCompare(b.customer.name);
    } else if (sortField === 'priority') {
      const priorityOrder = { low: 0, normal: 1, high: 2, urgent: 3 };
      compareResult = priorityOrder[a.priority] - priorityOrder[b.priority];
    }

    return sortDirection === 'asc' ? compareResult : -compareResult;
  });

  const handleRowClick = (id: string) => {
    router.push(`/appointments/${id}`);
  };

  const handleView = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    router.push(`/appointments/${id}`);
  };

  const handleEdit = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    router.push(`/appointments/${id}/edit`);
  };

  const handleDelete = (e: React.MouseEvent, appointment: ServiceAppointment) => {
    e.stopPropagation();
    setAppointmentToDelete(appointment);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (appointmentToDelete) {
      onDelete(appointmentToDelete.id);
      setDeleteModalOpen(false);
      setAppointmentToDelete(null);
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDirection === 'asc' ? (
      <ChevronUp className="h-4 w-4 inline ml-1" />
    ) : (
      <ChevronDown className="h-4 w-4 inline ml-1" />
    );
  };

  if (appointments.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
        <p className="text-gray-500">No appointments found. Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableHeaderCell
              sortable
              sortDirection={sortField === 'appointmentDate' ? sortDirection : null}
              onSort={() => handleSort('appointmentDate')}
            >
              Date/Time
            </TableHeaderCell>
            <TableHeaderCell
              sortable
              sortDirection={sortField === 'customerName' ? sortDirection : null}
              onSort={() => handleSort('customerName')}
            >
              Customer
            </TableHeaderCell>
            <TableHeaderCell>Vehicle</TableHeaderCell>
            <TableHeaderCell>Service Type</TableHeaderCell>
            <TableHeaderCell
              sortable
              sortDirection={sortField === 'priority' ? sortDirection : null}
              onSort={() => handleSort('priority')}
            >
              Priority
            </TableHeaderCell>
            <TableHeaderCell>Status</TableHeaderCell>
            <TableHeaderCell className="text-right">Actions</TableHeaderCell>
          </TableHeader>
          <TableBody>
            {sortedAppointments.map((appointment) => {
              const isToday = appointment.appointmentDate === today;
              const isUrgent = appointment.priority === 'urgent';
              let rowClassName = 'cursor-pointer hover:bg-gray-50';

              if (isUrgent && isToday) {
                rowClassName = 'bg-danger-50 hover:bg-danger-100 cursor-pointer';
              } else if (isUrgent) {
                rowClassName = 'bg-danger-50/50 hover:bg-danger-100/50 cursor-pointer';
              } else if (isToday) {
                rowClassName = 'bg-primary-50 hover:bg-primary-100 cursor-pointer';
              }

              const serviceTypeLabel = appointment.serviceType
                .split('-')
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ');

              const statusLabel = appointment.status
                .split('-')
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ');

              return (
                <TableRow
                  key={appointment.id}
                  onClick={() => handleRowClick(appointment.id)}
                  className={rowClassName}
                >
                  <TableCell>
                    <div className="space-y-1">
                      <div className={`font-medium ${isToday ? 'text-primary-600' : ''}`}>
                        {formatDate(appointment.appointmentDate, 'MMM dd, yyyy')}
                      </div>
                      <div className={`text-sm ${isUrgent ? 'text-danger-600 font-medium' : 'text-gray-500'}`}>
                        {appointment.appointmentTime}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">{appointment.customer.name}</div>
                      <div className="text-sm text-gray-500">
                        {formatPhoneNumber(appointment.customer.phone)}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">
                        {appointment.vehicle.year} {appointment.vehicle.make} {appointment.vehicle.model}
                      </div>
                      {appointment.vehicle.vin && (
                        <div className="text-sm text-gray-500 font-mono">
                          {appointment.vehicle.vin}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{serviceTypeLabel}</span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={appointment.priority}>
                      {appointment.priority.charAt(0).toUpperCase() + appointment.priority.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={appointment.status}>
                      {statusLabel}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => handleView(e, appointment.id)}
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => handleEdit(e, appointment.id)}
                        title="Edit Appointment"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => handleDelete(e, appointment)}
                        title="Delete Appointment"
                      >
                        <Trash2 className="h-4 w-4 text-danger-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Appointment"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Are you sure you want to delete the appointment for{' '}
            <strong>{appointmentToDelete?.customer.name}</strong> on{' '}
            <strong>
              {appointmentToDelete &&
                formatDate(appointmentToDelete.appointmentDate, 'MMM dd, yyyy')}{' '}
              at {appointmentToDelete?.appointmentTime}
            </strong>
            ?
          </p>
          <p className="text-sm text-gray-500">This action cannot be undone.</p>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => setDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={confirmDelete}>
              Delete Appointment
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
