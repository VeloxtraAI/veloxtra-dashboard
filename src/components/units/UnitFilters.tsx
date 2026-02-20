'use client';

import { useState, useEffect } from 'react';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import { VEHICLE_CONDITIONS, VEHICLE_TYPES, STATUSES } from '@/lib/constants';
import { UnitFilters as UnitFiltersType } from '@/types/unit';
import { debounce } from '@/lib/utils';
import { X } from 'lucide-react';

interface UnitFiltersProps {
  onFiltersChange: (filters: UnitFiltersType) => void;
}

export function UnitFilters({ onFiltersChange }: UnitFiltersProps) {
  const [search, setSearch] = useState('');
  const [condition, setCondition] = useState<string>('');
  const [type, setType] = useState<string>('');
  const [status, setStatus] = useState<string>('');

  // Debounced search handler
  useEffect(() => {
    const debouncedSearch = debounce(() => {
      onFiltersChange({
        search: search || undefined,
        condition: (condition as any) || undefined,
        type: (type as any) || undefined,
        status: (status as any) || undefined,
      });
    }, 300);

    debouncedSearch();
  }, [search, condition, type, status, onFiltersChange]);

  const handleClearFilters = () => {
    setSearch('');
    setCondition('');
    setType('');
    setStatus('');
    onFiltersChange({});
  };

  const hasActiveFilters = search || condition || type || status;

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Search Input */}
        <div className="lg:col-span-2">
          <Input
            type="text"
            placeholder="Search by VIN, stock #, make, model, or year..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Condition Filter */}
        <Select
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          options={[{ value: '', label: 'All Conditions' }, ...VEHICLE_CONDITIONS]}
        />

        {/* Type Filter */}
        <Select
          value={type}
          onChange={(e) => setType(e.target.value)}
          options={[{ value: '', label: 'All Types' }, ...VEHICLE_TYPES]}
        />

        {/* Status Filter */}
        <Select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          options={[{ value: '', label: 'All Statuses' }, ...STATUSES]}
        />
      </div>

      {/* Clear Filters Button */}
      {hasActiveFilters && (
        <div className="mt-3 flex justify-end">
          <Button
            variant="outline"
            size="sm"
            onClick={handleClearFilters}
          >
            <X className="h-4 w-4 mr-1" />
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
}
