'use client';

import { useState, useEffect } from 'react';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import { PART_CATEGORIES, PART_CONDITIONS, STATUSES } from '@/lib/constants';
import { PartFilters as PartFiltersType } from '@/types/part';
import { debounce } from '@/lib/utils';
import { X } from 'lucide-react';

interface PartFiltersProps {
  onFiltersChange: (filters: PartFiltersType) => void;
}

export function PartFilters({ onFiltersChange }: PartFiltersProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('');
  const [condition, setCondition] = useState<string>('');
  const [status, setStatus] = useState<string>('');
  const [inStock, setInStock] = useState(false);
  const [lowStock, setLowStock] = useState(false);

  // Debounced search handler
  useEffect(() => {
    const debouncedSearch = debounce(() => {
      onFiltersChange({
        search: search || undefined,
        category: (category as any) || undefined,
        condition: (condition as any) || undefined,
        status: (status as any) || undefined,
        inStock: inStock || undefined,
        lowStock: lowStock || undefined,
      });
    }, 300);

    debouncedSearch();
  }, [search, category, condition, status, inStock, lowStock, onFiltersChange]);

  const handleClearFilters = () => {
    setSearch('');
    setCategory('');
    setCondition('');
    setStatus('');
    setInStock(false);
    setLowStock(false);
    onFiltersChange({});
  };

  const hasActiveFilters = search || category || condition || status || inStock || lowStock;

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Search Input */}
        <div className="lg:col-span-2">
          <Input
            type="text"
            placeholder="Search by part name, part number, or manufacturer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Category Filter */}
        <Select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          options={[{ value: '', label: 'All Categories' }, ...PART_CATEGORIES]}
        />

        {/* Condition Filter */}
        <Select
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          options={[{ value: '', label: 'All Conditions' }, ...PART_CONDITIONS]}
        />

        {/* Status Filter */}
        <Select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          options={[{ value: '', label: 'All Statuses' }, ...STATUSES]}
        />
      </div>

      {/* Stock Filters */}
      <div className="mt-3 flex gap-4">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => setInStock(e.target.checked)}
            className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
          />
          <span className="text-sm text-gray-700">In Stock</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={lowStock}
            onChange={(e) => setLowStock(e.target.checked)}
            className="h-4 w-4 text-warning-600 focus:ring-warning-500 border-gray-300 rounded"
          />
          <span className="text-sm text-gray-700">Low Stock</span>
        </label>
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
