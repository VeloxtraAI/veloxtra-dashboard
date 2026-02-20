'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useParts } from '@/hooks/useParts';
import { useToast } from '@/hooks/useToast';
import { PartForm } from '@/components/parts/PartForm';
import Card from '@/components/ui/Card';
import Toast from '@/components/ui/Toast';
import { PartFormData } from '@/types/part';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function EditPartPage() {
  const params = useParams();
  const router = useRouter();
  const { getPartById, updatePart } = useParts();
  const { toasts, success, error, removeToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const part = getPartById(params.id as string);

  if (!part) {
    return (
      <div className="space-y-6">
        <div>
          <Link
            href="/parts"
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Parts
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Part Not Found</h1>
        </div>
        <Card>
          <p className="text-gray-500">The part you are trying to edit does not exist.</p>
        </Card>
      </div>
    );
  }

  const handleSubmit = (data: PartFormData) => {
    setIsLoading(true);
    try {
      const updatedPart = updatePart(part.id, data);
      if (updatedPart) {
        success('Part updated successfully');
        // Redirect to the detail page
        setTimeout(() => {
          router.push(`/parts/${part.id}`);
        }, 500);
      } else {
        error('Failed to update part');
        setIsLoading(false);
      }
    } catch (err) {
      error('Failed to update part');
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    router.push(`/parts/${part.id}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          href={`/parts/${part.id}`}
          className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Part Details
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Edit Part - {part.name}</h1>
        <p className="text-gray-500 mt-1">
          Update part information and inventory
        </p>
      </div>

      {/* Form */}
      <PartForm
        initialData={part}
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
