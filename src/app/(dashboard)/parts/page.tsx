'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useParts } from '@/hooks/useParts';
import { useToast } from '@/hooks/useToast';
import { PartFilters } from '@/components/parts/PartFilters';
import { PartTable } from '@/components/parts/PartTable';
import Button from '@/components/ui/Button';
import Toast from '@/components/ui/Toast';
import { PartFilters as PartFiltersType } from '@/types/part';
import { Plus, AlertTriangle } from 'lucide-react';

export default function PartsPage() {
  const router = useRouter();
  const { filterParts, deletePart, getLowStockParts } = useParts();
  const { toasts, success, error, removeToast } = useToast();
  const [filters, setFilters] = useState<PartFiltersType>({});

  const parts = filterParts(filters);
  const lowStockParts = getLowStockParts();

  const handleFiltersChange = (newFilters: PartFiltersType) => {
    setFilters(newFilters);
  };

  const handleDelete = (id: string) => {
    const deleted = deletePart(id);
    if (deleted) {
      success('Part deleted successfully');
    } else {
      error('Failed to delete part');
    }
  };

  const handleAddNew = () => {
    router.push('/parts/new');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Parts Inventory</h1>
          <p className="text-gray-500 mt-1">
            Manage your parts and inventory
          </p>
        </div>
        <Button onClick={handleAddNew}>
          <Plus className="h-4 w-4 mr-2" />
          Add New Part
        </Button>
      </div>

      {/* Low Stock Alert Banner */}
      {lowStockParts.length > 0 && (
        <div className="bg-warning-50 border border-warning-300 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-warning-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-warning-900">
                Low Stock Alert
              </h3>
              <p className="text-sm text-warning-700 mt-1">
                {lowStockParts.length} {lowStockParts.length === 1 ? 'part' : 'parts'} at or below reorder level.
                Consider restocking soon to avoid shortages.
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {lowStockParts.slice(0, 5).map((part) => (
                  <button
                    key={part.id}
                    onClick={() => router.push(`/parts/${part.id}`)}
                    className="text-xs bg-white border border-warning-300 rounded px-2 py-1 hover:bg-warning-100 transition-colors"
                  >
                    {part.name} ({part.available} available)
                  </button>
                ))}
                {lowStockParts.length > 5 && (
                  <span className="text-xs text-warning-700 px-2 py-1">
                    +{lowStockParts.length - 5} more
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <PartFilters onFiltersChange={handleFiltersChange} />

      {/* Results Count */}
      <div className="text-sm text-gray-600">
        Showing {parts.length} {parts.length === 1 ? 'part' : 'parts'}
      </div>

      {/* Parts Table */}
      <PartTable parts={parts} onDelete={handleDelete} />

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
