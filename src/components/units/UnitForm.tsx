'use client';

import { useState } from 'react';
import { Unit, UnitFormData } from '@/types/unit';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import Button from '@/components/ui/Button';
import {
  VEHICLE_CONDITIONS,
  VEHICLE_TYPES,
  FUEL_TYPES,
  TRANSMISSION_TYPES,
  DRIVE_TYPES,
  STATUSES,
} from '@/lib/constants';

interface UnitFormProps {
  initialData?: Unit;
  onSubmit: (data: UnitFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function UnitForm({ initialData, onSubmit, onCancel, isLoading }: UnitFormProps) {
  const [formData, setFormData] = useState<UnitFormData>({
    vin: initialData?.vin || '',
    stockNumber: initialData?.stockNumber || '',
    make: initialData?.make || '',
    model: initialData?.model || '',
    year: initialData?.year || new Date().getFullYear(),
    trim: initialData?.trim || '',
    condition: initialData?.condition || 'used',
    type: initialData?.type || 'sedan',
    mileage: initialData?.mileage || 0,
    exteriorColor: initialData?.exteriorColor || '',
    interiorColor: initialData?.interiorColor || '',
    fuelType: initialData?.fuelType || 'gasoline',
    transmission: initialData?.transmission || 'automatic',
    drivetrain: initialData?.drivetrain || 'fwd',
    engine: initialData?.engine || '',
    msrp: initialData?.msrp || 0,
    salePrice: initialData?.salePrice || 0,
    status: initialData?.status || 'active',
    location: initialData?.location || '',
    features: initialData?.features || [],
    description: initialData?.description || '',
    images: initialData?.images || [],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [featuresInput, setFeaturesInput] = useState(
    initialData?.features?.join(', ') || ''
  );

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

  const handleFeaturesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFeaturesInput(e.target.value);
    const featuresArray = e.target.value
      .split(',')
      .map((f) => f.trim())
      .filter((f) => f.length > 0);
    setFormData((prev) => ({
      ...prev,
      features: featuresArray,
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Required fields
    if (!formData.vin.trim()) newErrors.vin = 'VIN is required';
    if (!formData.stockNumber.trim()) newErrors.stockNumber = 'Stock number is required';
    if (!formData.make.trim()) newErrors.make = 'Make is required';
    if (!formData.model.trim()) newErrors.model = 'Model is required';
    if (!formData.year || formData.year < 1900 || formData.year > new Date().getFullYear() + 2) {
      newErrors.year = 'Valid year is required';
    }
    if (!formData.exteriorColor.trim()) newErrors.exteriorColor = 'Exterior color is required';
    if (!formData.interiorColor.trim()) newErrors.interiorColor = 'Interior color is required';
    if (!formData.engine.trim()) newErrors.engine = 'Engine is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';

    // Numeric validations
    if (formData.mileage < 0) newErrors.mileage = 'Mileage must be positive';
    if (formData.msrp <= 0) newErrors.msrp = 'MSRP must be greater than 0';
    if (formData.salePrice <= 0) newErrors.salePrice = 'Sale price must be greater than 0';

    // VIN format validation (basic)
    if (formData.vin && formData.vin.length !== 17) {
      newErrors.vin = 'VIN must be 17 characters';
    }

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
              label="VIN"
              name="vin"
              value={formData.vin}
              onChange={handleChange}
              error={errors.vin}
              required
              placeholder="17-character VIN"
              maxLength={17}
            />
          </div>
          <div>
            <Input
              label="Stock Number"
              name="stockNumber"
              value={formData.stockNumber}
              onChange={handleChange}
              error={errors.stockNumber}
              required
              placeholder="e.g., ST12345"
            />
          </div>
        </div>
      </div>

      {/* Basic Information Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <Input
              label="Make"
              name="make"
              value={formData.make}
              onChange={handleChange}
              error={errors.make}
              required
              placeholder="e.g., Toyota"
            />
          </div>
          <div>
            <Input
              label="Model"
              name="model"
              value={formData.model}
              onChange={handleChange}
              error={errors.model}
              required
              placeholder="e.g., Camry"
            />
          </div>
          <div>
            <Input
              label="Year"
              name="year"
              type="number"
              value={formData.year}
              onChange={handleNumberChange}
              error={errors.year}
              required
              min={1900}
              max={new Date().getFullYear() + 2}
            />
          </div>
          <div>
            <Input
              label="Trim"
              name="trim"
              value={formData.trim}
              onChange={handleChange}
              placeholder="e.g., XLE, Sport"
            />
          </div>
        </div>
      </div>

      {/* Classification Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Classification</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Select
              label="Condition"
              name="condition"
              value={formData.condition}
              onChange={handleChange}
              required
            >
              {VEHICLE_CONDITIONS.map((cond) => (
                <option key={cond.value} value={cond.value}>
                  {cond.label}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Select
              label="Type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
            >
              {VEHICLE_TYPES.map((vType) => (
                <option key={vType.value} value={vType.value}>
                  {vType.label}
                </option>
              ))}
            </Select>
          </div>
        </div>
      </div>

      {/* Specifications Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <Input
              label="Mileage"
              name="mileage"
              type="number"
              value={formData.mileage}
              onChange={handleNumberChange}
              error={errors.mileage}
              required
              min={0}
              placeholder="0"
            />
          </div>
          <div>
            <Input
              label="Exterior Color"
              name="exteriorColor"
              value={formData.exteriorColor}
              onChange={handleChange}
              error={errors.exteriorColor}
              required
              placeholder="e.g., Black, Silver"
            />
          </div>
          <div>
            <Input
              label="Interior Color"
              name="interiorColor"
              value={formData.interiorColor}
              onChange={handleChange}
              error={errors.interiorColor}
              required
              placeholder="e.g., Beige, Black"
            />
          </div>
          <div>
            <Select
              label="Fuel Type"
              name="fuelType"
              value={formData.fuelType}
              onChange={handleChange}
              required
            >
              {FUEL_TYPES.map((fuel) => (
                <option key={fuel.value} value={fuel.value}>
                  {fuel.label}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Select
              label="Transmission"
              name="transmission"
              value={formData.transmission}
              onChange={handleChange}
              required
            >
              {TRANSMISSION_TYPES.map((trans) => (
                <option key={trans.value} value={trans.value}>
                  {trans.label}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Select
              label="Drivetrain"
              name="drivetrain"
              value={formData.drivetrain}
              onChange={handleChange}
              required
            >
              {DRIVE_TYPES.map((drive) => (
                <option key={drive.value} value={drive.value}>
                  {drive.label}
                </option>
              ))}
            </Select>
          </div>
          <div className="md:col-span-2 lg:col-span-3">
            <Input
              label="Engine"
              name="engine"
              value={formData.engine}
              onChange={handleChange}
              error={errors.engine}
              required
              placeholder="e.g., 2.5L 4-Cylinder"
            />
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Input
              label="MSRP"
              name="msrp"
              type="number"
              value={formData.msrp}
              onChange={handleNumberChange}
              error={errors.msrp}
              required
              min={0}
              step={100}
              placeholder="0"
            />
          </div>
          <div>
            <Input
              label="Sale Price"
              name="salePrice"
              type="number"
              value={formData.salePrice}
              onChange={handleNumberChange}
              error={errors.salePrice}
              required
              min={0}
              step={100}
              placeholder="0"
            />
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Details</h2>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Select
                label="Status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
              >
                {STATUSES.map((stat) => (
                  <option key={stat.value} value={stat.value}>
                    {stat.label}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Input
                label="Location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                error={errors.location}
                required
                placeholder="e.g., Lot A, Row 3"
              />
            </div>
          </div>
          <div>
            <Textarea
              label="Features"
              name="features"
              value={featuresInput}
              onChange={handleFeaturesChange}
              placeholder="Enter features separated by commas (e.g., Leather Seats, Sunroof, Navigation)"
              rows={3}
              helperText="Separate features with commas"
            />
          </div>
          <div>
            <Textarea
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter detailed description of the vehicle..."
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
          {isLoading ? 'Saving...' : initialData ? 'Update Unit' : 'Create Unit'}
        </Button>
      </div>
    </form>
  );
}
