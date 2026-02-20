'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useUnits } from '@/hooks/useUnits';
import { useToast } from '@/hooks/useToast';
import { UnitForm } from '@/components/units/UnitForm';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Toast from '@/components/ui/Toast';
import { UnitFormData } from '@/types/unit';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function EditUnitPage() {
  const params = useParams();
  const router = useRouter();
  const { getUnitById, updateUnit } = useUnits();
  const { toasts, success, error, removeToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const unit = getUnitById(params.id as string);

  if (!unit) {
    return (
      <div className="space-y-6">
        <div>
          <Link
            href="/units"
            className="inline-flex items-center text-sm text-primary-600 hover:text-primary-700 mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Units
          </Link>
        </div>
        <Card className="p-12 text-center">
          <p className="text-gray-500">Unit not found</p>
          <Button
            variant="outline"
            onClick={() => router.push('/units')}
            className="mt-4"
          >
            Return to Units
          </Button>
        </Card>
      </div>
    );
  }

  const handleSubmit = (data: UnitFormData) => {
    setIsLoading(true);
    try {
      const updatedUnit = updateUnit(unit.id, data);
      if (updatedUnit) {
        success('Unit updated successfully');
        // Redirect to the detail page after a short delay
        setTimeout(() => {
          router.push(`/units/${unit.id}`);
        }, 500);
      } else {
        error('Failed to update unit');
        setIsLoading(false);
      }
    } catch (err) {
      error('Failed to update unit');
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    router.push(`/units/${unit.id}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          href={`/units/${unit.id}`}
          className="inline-flex items-center text-sm text-primary-600 hover:text-primary-700 mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Unit Details
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">
          Edit Unit - {unit.year} {unit.make} {unit.model}
        </h1>
        <p className="text-gray-500 mt-1">
          Update vehicle information
        </p>
      </div>

      {/* Form */}
      <UnitForm
        initialData={unit}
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
