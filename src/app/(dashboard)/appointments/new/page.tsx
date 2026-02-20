'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppointments } from '@/hooks/useAppointments';
import { useToast } from '@/hooks/useToast';
import { AppointmentForm } from '@/components/appointments/AppointmentForm';
import Toast from '@/components/ui/Toast';
import { AppointmentFormData } from '@/types/appointment';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewAppointmentPage() {
  const router = useRouter();
  const { createAppointment } = useAppointments();
  const { toasts, success, error, removeToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (data: AppointmentFormData) => {
    setIsLoading(true);
    try {
      const newAppointment = createAppointment(data);
      success('Appointment created successfully');
      // Redirect to the detail page
      setTimeout(() => {
        router.push(`/appointments/${newAppointment.id}`);
      }, 500);
    } catch (err) {
      error('Failed to create appointment');
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    router.push('/appointments');
  };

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
        <h1 className="text-3xl font-bold text-gray-900">Create New Appointment</h1>
        <p className="text-gray-500 mt-1">
          Schedule a new service appointment for a customer
        </p>
      </div>

      {/* Form */}
      <AppointmentForm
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
