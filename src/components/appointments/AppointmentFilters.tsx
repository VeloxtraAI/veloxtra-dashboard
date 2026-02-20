'use client';

import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import { AppointmentFilters as AppointmentFiltersType } from '@/types/appointment';
import { SERVICE_TYPES, APPOINTMENT_STATUSES, PRIORITY_LEVELS } from '@/lib/constants';
import { debounce } from '@/lib/utils';

interface AppointmentFiltersProps {
  onFiltersChange: (filters: AppointmentFiltersType) => void;
}

export function AppointmentFilters({ onFiltersChange }: AppointmentFiltersProps) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [priority, setPriority] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Debounced search handler
  useEffect(() => {
    const debouncedSearch = debounce(() => {
      applyFilters();
    }, 300);

    debouncedSearch();
  }, [search]);

  // Apply filters immediately for dropdowns and dates
  useEffect(() => {
    applyFilters();
  }, [status, serviceType, priority, startDate, endDate]);

  const applyFilters = () => {
    const filters: AppointmentFiltersType = {};

    if (search) filters.search = search;
    if (status) filters.status = status as AppointmentFiltersType['status'];
    if (serviceType) filters.serviceType = serviceType as AppointmentFiltersType['serviceType'];
    if (priority) filters.priority = priority as AppointmentFiltersType['priority'];
    if (startDate) filters.startDate = startDate;
    if (endDate) filters.endDate = endDate;

    onFiltersChange(filters);
  };

  const handleClearFilters = () => {
    setSearch('');
    setStatus('');
    setServiceType('');
    setPriority('');
    setStartDate('');
    setEndDate('');
    onFiltersChange({});
  };

  const hasActiveFilters = search || status || serviceType || priority || startDate || endDate;

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-4">
      <div className="flex flex-wrap gap-4">
        {/* Search */}
        <div className="flex-1 min-w-[250px] relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <Input
            type="text"
            placeholder="Search by customer, vehicle, VIN, phone, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Status Filter */}
        <div className="w-full sm:w-auto min-w-[180px]">
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            options={[
              { value: '', label: 'All Statuses' },
              ...APPOINTMENT_STATUSES,
            ]}
          />
        </div>

        {/* Service Type Filter */}
        <div className="w-full sm:w-auto min-w-[180px]">
          <Select
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            options={[
              { value: '', label: 'All Services' },
              ...SERVICE_TYPES,
            ]}
          />
        </div>

        {/* Priority Filter */}
        <div className="w-full sm:w-auto min-w-[150px]">
          <Select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            options={[
              { value: '', label: 'All Priorities' },
              ...PRIORITY_LEVELS,
            ]}
          />
        </div>
      </div>

      {/* Date Range */}
      <div className="flex flex-wrap gap-4 items-center">
        <div className="w-full sm:w-auto">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Start Date
          </label>
          <Input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>

        <div className="w-full sm:w-auto">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            End Date
          </label>
          <Input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <div className="w-full sm:w-auto sm:ml-auto sm:mt-6">
            <Button
              variant="outline"
              onClick={handleClearFilters}
              className="w-full sm:w-auto"
            >
              <X className="h-4 w-4 mr-2" />
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
