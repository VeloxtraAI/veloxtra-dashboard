'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { useAppointments } from '@/hooks/useAppointments';
import { useToast } from '@/hooks/useToast';
import { AppointmentForm } from '@/components/appointments/AppointmentForm';
import Toast from '@/components/ui/Toast';
import Button from '@/components/ui/Button';
import { AppointmentFormData } from '@/types/appointment';
import { ArrowLeft, AlertCircle } from 'lucide-react';

export default function EditAppointmentPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const { getAppointmentById, updateAppointment } = useAppointments();
  const { toasts, success, error, removeToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const appointment = getAppointmentById(id);

  if (!appointment) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Appointment Not Found</h2>
        <p className="text-gray-500 mb-6">
          The appointment you're trying to edit doesn't exist or has been deleted.
        </p>
        <Link href="/appointments">
          <Button>Back to Appointments</Button>
        </Link>
      </div>
    );
  }

  const handleSubmit = (data: AppointmentFormData) => {
    setIsLoading(true);
    try {
      const updated = updateAppointment(id, data);
      if (updated) {
        success('Appointment updated successfully');
        // Redirect to the detail page
        setTimeout(() => {
          router.push(`/appointments/${id}`);
        }, 500);
      } else {
        error('Failed to update appointment');
        setIsLoading(false);
      }
    } catch (err) {
      error('Failed to update appointment');
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    router.push(`/appointments/${id}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          href={`/appointments/${id}`}
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Appointment Details
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">
          Edit Appointment - {appointment.customer.name}
        </h1>
        <p className="text-gray-500 mt-1">
          Update the appointment information
        </p>
      </div>

      {/* Form */}
      <AppointmentForm
        appointment={appointment}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isLoading={isLoading}
      />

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
