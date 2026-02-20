'use client';

import { useState, useEffect } from 'react';
import { Part, PartFormData } from '@/types/part';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import Button from '@/components/ui/Button';
import {
  PART_CATEGORIES,
  PART_CONDITIONS,
  STATUSES,
} from '@/lib/constants';

interface PartFormProps {
  initialData?: Part;
  onSubmit: (data: PartFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function PartForm({ initialData, onSubmit, onCancel, isLoading }: PartFormProps) {
  const [formData, setFormData] = useState<PartFormData>({
    partNumber: initialData?.partNumber || '',
    name: initialData?.name || '',
    category: initialData?.category || 'engine',
    condition: initialData?.condition || 'new',
    description: initialData?.description || '',
    manufacturer: initialData?.manufacturer || '',
    inStock: initialData?.inStock || 0,
    reserved: initialData?.reserved || 0,
    reorderLevel: initialData?.reorderLevel || 5,
    reorderQuantity: initialData?.reorderQuantity || 10,
    cost: initialData?.cost || 0,
    price: initialData?.price || 0,
    location: initialData?.location || '',
    binLocation: initialData?.binLocation || '',
    compatibleMakes: initialData?.compatibleMakes || [],
    compatibleModels: initialData?.compatibleModels || [],
    compatibleYears: initialData?.compatibleYears || [],
    status: initialData?.status || 'active',
    notes: initialData?.notes || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [compatibleMakesInput, setCompatibleMakesInput] = useState(
    initialData?.compatibleMakes?.join(', ') || ''
  );
  const [compatibleModelsInput, setCompatibleModelsInput] = useState(
    initialData?.compatibleModels?.join(', ') || ''
  );
  const [compatibleYearsInput, setCompatibleYearsInput] = useState(
    initialData?.compatibleYears?.join(', ') || ''
  );

  // Calculate available quantity
  const availableQuantity = formData.inStock - formData.reserved;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value === '' ? 0 : parseFloat(value),
    }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleCompatibleMakesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCompatibleMakesInput(value);
    const makesArray = value
      .split(',')
      .map((m) => m.trim())
      .filter((m) => m.length > 0);
    setFormData((prev) => ({
      ...prev,
      compatibleMakes: makesArray,
    }));
  };

  const handleCompatibleModelsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCompatibleModelsInput(value);
    const modelsArray = value
      .split(',')
      .map((m) => m.trim())
      .filter((m) => m.length > 0);
    setFormData((prev) => ({
      ...prev,
      compatibleModels: modelsArray,
    }));
  };

  const handleCompatibleYearsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCompatibleYearsInput(value);
    const yearsArray = value
      .split(',')
      .map((y) => parseInt(y.trim()))
      .filter((y) => !isNaN(y));
    setFormData((prev) => ({
      ...prev,
      compatibleYears: yearsArray,
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Required fields
    if (!formData.partNumber.trim()) newErrors.partNumber = 'Part number is required';
    if (!formData.name.trim()) newErrors.name = 'Part name is required';
    if (!formData.manufacturer.trim()) newErrors.manufacturer = 'Manufacturer is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';

    // Numeric validations
    if (formData.inStock < 0) newErrors.inStock = 'In stock must be non-negative';
    if (formData.reserved < 0) newErrors.reserved = 'Reserved must be non-negative';
    if (formData.reserved > formData.inStock) {
      newErrors.reserved = 'Reserved cannot exceed in stock quantity';
    }
    if (formData.reorderLevel < 0) newErrors.reorderLevel = 'Reorder level must be non-negative';
    if (formData.reorderQuantity <= 0) newErrors.reorderQuantity = 'Reorder quantity must be greater than 0';
    if (formData.cost < 0) newErrors.cost = 'Cost must be non-negative';
    if (formData.price <= 0) newErrors.price = 'Price must be greater than 0';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Identification Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Identification</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Input
              label="Part Number"
              name="partNumber"
              value={formData.partNumber}
              onChange={handleChange}
              error={errors.partNumber}
              required
              placeholder="e.g., P-12345"
            />
          </div>
          <div>
            <Input
              label="Part Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              error={errors.name}
              required
              placeholder="e.g., Brake Pad Set"
            />
          </div>
        </div>
      </div>

      {/* Classification Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Classification</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Select
              label="Category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              options={PART_CATEGORIES}
            />
          </div>
          <div>
            <Select
              label="Condition"
              name="condition"
              value={formData.condition}
              onChange={handleChange}
              required
              options={PART_CONDITIONS}
            />
          </div>
          <div>
            <Input
              label="Manufacturer"
              name="manufacturer"
              value={formData.manufacturer}
              onChange={handleChange}
              error={errors.manufacturer}
              required
              placeholder="e.g., Bosch, ACDelco"
            />
          </div>
        </div>
        <div className="mt-4">
          <Textarea
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter detailed description of the part..."
            rows={3}
          />
        </div>
      </div>

      {/* Inventory Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Inventory</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <Input
              label="In Stock"
              name="inStock"
              type="number"
              value={formData.inStock}
              onChange={handleNumberChange}
              error={errors.inStock}
              required
              min={0}
              placeholder="0"
            />
          </div>
          <div>
            <Input
              label="Reserved"
              name="reserved"
              type="number"
              value={formData.reserved}
              onChange={handleNumberChange}
              error={errors.reserved}
              required
              min={0}
              placeholder="0"
            />
          </div>
          <div>
            <Input
              label="Reorder Level"
              name="reorderLevel"
              type="number"
              value={formData.reorderLevel}
              onChange={handleNumberChange}
              error={errors.reorderLevel}
              required
              min={0}
              placeholder="5"
              helperText="Alert when available reaches this level"
            />
          </div>
          <div>
            <Input
              label="Reorder Quantity"
              name="reorderQuantity"
              type="number"
              value={formData.reorderQuantity}
              onChange={handleNumberChange}
              error={errors.reorderQuantity}
              required
              min={1}
              placeholder="10"
              helperText="Default quantity to reorder"
            />
          </div>
        </div>
        {/* Available Quantity Display */}
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            Available Quantity (Auto-calculated):
            <span className={`ml-2 text-lg font-bold ${
              availableQuantity <= formData.reorderLevel ? 'text-warning-700' : 'text-success-700'
            }`}>
              {availableQuantity}
            </span>
            {availableQuantity <= formData.reorderLevel && (
              <span className="ml-2 text-xs text-warning-700">(Low Stock Warning)</span>
            )}
          </p>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Input
              label="Cost"
              name="cost"
              type="number"
              value={formData.cost}
              onChange={handleNumberChange}
              error={errors.cost}
              required
              min={0}
              step={0.01}
              placeholder="0.00"
              helperText="Purchase cost per unit"
            />
          </div>
          <div>
            <Input
              label="Price"
              name="price"
              type="number"
              value={formData.price}
              onChange={handleNumberChange}
              error={errors.price}
              required
              min={0}
              step={0.01}
              placeholder="0.00"
              helperText="Selling price per unit"
            />
          </div>
        </div>
      </div>

      {/* Storage Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Storage</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Input
              label="Location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              error={errors.location}
              required
              placeholder="e.g., Warehouse A"
            />
          </div>
          <div>
            <Input
              label="Bin Location"
              name="binLocation"
              value={formData.binLocation}
              onChange={handleChange}
              placeholder="e.g., Aisle 3, Shelf B"
            />
          </div>
        </div>
      </div>

      {/* Compatibility Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Compatibility</h2>
        <div className="space-y-4">
          <div>
            <Input
              label="Compatible Makes"
              name="compatibleMakes"
              value={compatibleMakesInput}
              onChange={handleCompatibleMakesChange}
              placeholder="e.g., Toyota, Honda, Ford"
              helperText="Separate makes with commas"
            />
          </div>
          <div>
            <Input
              label="Compatible Models"
              name="compatibleModels"
              value={compatibleModelsInput}
              onChange={handleCompatibleModelsChange}
              placeholder="e.g., Camry, Accord, F-150"
              helperText="Separate models with commas"
            />
          </div>
          <div>
            <Input
              label="Compatible Years"
              name="compatibleYears"
              value={compatibleYearsInput}
              onChange={handleCompatibleYearsChange}
              placeholder="e.g., 2018, 2019, 2020, 2021"
              helperText="Separate years with commas"
            />
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Details</h2>
        <div className="space-y-4">
          <div>
            <Select
              label="Status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
              options={STATUSES}
            />
          </div>
          <div>
            <Textarea
              label="Notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Enter any additional notes or comments..."
              rows={4}
            />
          </div>
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex justify-end gap-3 bg-white p-6 rounded-lg border border-gray-200">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? 'Saving...' : initialData ? 'Update Part' : 'Create Part'}
        </Button>
      </div>
    </form>
  );
}
