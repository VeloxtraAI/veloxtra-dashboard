'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUnits } from '@/hooks/useUnits';
import { useToast } from '@/hooks/useToast';
import { UnitFilters } from '@/components/units/UnitFilters';
import { UnitTable } from '@/components/units/UnitTable';
import Button from '@/components/ui/Button';
import Toast from '@/components/ui/Toast';
import { UnitFilters as UnitFiltersType } from '@/types/unit';
import { Plus } from 'lucide-react';

export default function UnitsPage() {
  const router = useRouter();
  const { filterUnits, deleteUnit } = useUnits();
  const { toasts, success, error, removeToast } = useToast();
  const [filters, setFilters] = useState<UnitFiltersType>({});

  const units = filterUnits(filters);

  const handleFiltersChange = (newFilters: UnitFiltersType) => {
    setFilters(newFilters);
  };

  const handleDelete = (id: string) => {
    const deleted = deleteUnit(id);
    if (deleted) {
      success('Unit deleted successfully');
    } else {
      error('Failed to delete unit');
    }
  };

  const handleAddNew = () => {
    router.push('/units/new');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Units</h1>
          <p className="text-gray-500 mt-1">
            Manage your vehicle inventory
          </p>
        </div>
        <Button onClick={handleAddNew}>
          <Plus className="h-4 w-4 mr-2" />
          Add New Unit
        </Button>
      </div>

      {/* Filters */}
      <UnitFilters onFiltersChange={handleFiltersChange} />

      {/* Results Count */}
      <div className="text-sm text-gray-600">
        Showing {units.length} {units.length === 1 ? 'unit' : 'units'}
      </div>

      {/* Units Table */}
      <UnitTable units={units} onDelete={handleDelete} />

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
