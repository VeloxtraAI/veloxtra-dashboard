'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUnits } from '@/hooks/useUnits';
import { useToast } from '@/hooks/useToast';
import { UnitForm } from '@/components/units/UnitForm';
import Toast from '@/components/ui/Toast';
import { UnitFormData } from '@/types/unit';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewUnitPage() {
  const router = useRouter();
  const { createUnit } = useUnits();
  const { toasts, success, error, removeToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (data: UnitFormData) => {
    setIsLoading(true);
    try {
      const newUnit = createUnit(data);
      success('Unit created successfully');
      // Redirect to the detail page after a short delay
      setTimeout(() => {
        router.push(`/units/${newUnit.id}`);
      }, 500);
    } catch (err) {
      error('Failed to create unit');
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    router.push('/units');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/units"
          className="inline-flex items-center text-sm text-primary-600 hover:text-primary-700 mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Units
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Create New Unit</h1>
        <p className="text-gray-500 mt-1">
          Add a new vehicle to your inventory
        </p>
      </div>

      {/* Form */}
      <UnitForm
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
