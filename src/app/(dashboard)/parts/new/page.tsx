'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useParts } from '@/hooks/useParts';
import { useToast } from '@/hooks/useToast';
import { PartForm } from '@/components/parts/PartForm';
import Toast from '@/components/ui/Toast';
import { PartFormData } from '@/types/part';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewPartPage() {
  const router = useRouter();
  const { createPart } = useParts();
  const { toasts, success, error, removeToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (data: PartFormData) => {
    setIsLoading(true);
    try {
      const newPart = createPart(data);
      success('Part created successfully');
      // Redirect to the detail page
      setTimeout(() => {
        router.push(`/parts/${newPart.id}`);
      }, 500);
    } catch (err) {
      error('Failed to create part');
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    router.push('/parts');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/parts"
          className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Parts
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Create New Part</h1>
        <p className="text-gray-500 mt-1">
          Add a new part to your inventory
        </p>
      </div>

      {/* Form */}
      <PartForm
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
