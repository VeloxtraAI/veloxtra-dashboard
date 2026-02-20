'use client';

import { useState, FormEvent } from 'react';
import { ServiceAppointment, AppointmentFormData, ServiceType, PriorityLevel, AppointmentStatus } from '@/types/appointment';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import Button from '@/components/ui/Button';
import { SERVICE_TYPES, APPOINTMENT_STATUSES, PRIORITY_LEVELS } from '@/lib/constants';
import { User, Car, Calendar, Wrench, UserCog } from 'lucide-react';

interface AppointmentFormProps {
  appointment?: ServiceAppointment;
  onSubmit: (data: AppointmentFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function AppointmentForm({
  appointment,
  onSubmit,
  onCancel,
  isLoading = false,
}: AppointmentFormProps) {
  // Customer Information
  const [customerName, setCustomerName] = useState(appointment?.customer.name || '');
  const [customerEmail, setCustomerEmail] = useState(appointment?.customer.email || '');
  const [customerPhone, setCustomerPhone] = useState(appointment?.customer.phone || '');
  const [customerAddress, setCustomerAddress] = useState(appointment?.customer.address || '');

  // Vehicle Information
  const [vehicleMake, setVehicleMake] = useState(appointment?.vehicle.make || '');
  const [vehicleModel, setVehicleModel] = useState(appointment?.vehicle.model || '');
  const [vehicleYear, setVehicleYear] = useState(appointment?.vehicle.year?.toString() || '');
  const [vehicleVin, setVehicleVin] = useState(appointment?.vehicle.vin || '');
  const [vehicleMileage, setVehicleMileage] = useState(appointment?.vehicle.mileage?.toString() || '');
  const [vehicleUnitId, setVehicleUnitId] = useState(appointment?.vehicle.unitId || '');

  // Appointment Details
  const [appointmentDate, setAppointmentDate] = useState(appointment?.appointmentDate || '');
  const [appointmentTime, setAppointmentTime] = useState(appointment?.appointmentTime || '');
  const [duration, setDuration] = useState(appointment?.duration?.toString() || '60');
  const [serviceType, setServiceType] = useState(appointment?.serviceType || 'maintenance');
  const [priority, setPriority] = useState(appointment?.priority || 'normal');

  // Service Details
  const [description, setDescription] = useState(appointment?.description || '');
  const [requestedServices, setRequestedServices] = useState(
    appointment?.requestedServices.join(', ') || ''
  );
  const [estimatedCost, setEstimatedCost] = useState(
    appointment?.estimatedCost?.toString() || ''
  );

  // Assignment
  const [assignedTechnician, setAssignedTechnician] = useState(
    appointment?.assignedTechnician || ''
  );
  const [technicianNotes, setTechnicianNotes] = useState(appointment?.technicianNotes || '');

  // Status
  const [status, setStatus] = useState(appointment?.status || 'scheduled');
  const [notes, setNotes] = useState(appointment?.notes || '');

  // Validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Customer validation
    if (!customerName.trim()) newErrors.customerName = 'Customer name is required';
    if (!customerEmail.trim()) newErrors.customerEmail = 'Customer email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      newErrors.customerEmail = 'Invalid email format';
    }
    if (!customerPhone.trim()) newErrors.customerPhone = 'Customer phone is required';

    // Vehicle validation
    if (!vehicleMake.trim()) newErrors.vehicleMake = 'Vehicle make is required';
    if (!vehicleModel.trim()) newErrors.vehicleModel = 'Vehicle model is required';
    if (!vehicleYear.trim()) newErrors.vehicleYear = 'Vehicle year is required';
    else if (isNaN(Number(vehicleYear)) || Number(vehicleYear) < 1900 || Number(vehicleYear) > new Date().getFullYear() + 1) {
      newErrors.vehicleYear = 'Invalid vehicle year';
    }
    if (!vehicleMileage.trim()) newErrors.vehicleMileage = 'Mileage is required';
    else if (isNaN(Number(vehicleMileage)) || Number(vehicleMileage) < 0) {
      newErrors.vehicleMileage = 'Invalid mileage';
    }

    // Appointment validation
    if (!appointmentDate) newErrors.appointmentDate = 'Appointment date is required';
    if (!appointmentTime) newErrors.appointmentTime = 'Appointment time is required';
    if (!duration.trim()) newErrors.duration = 'Duration is required';
    else if (isNaN(Number(duration)) || Number(duration) <= 0) {
      newErrors.duration = 'Invalid duration';
    }

    // Service validation
    if (!description.trim()) newErrors.description = 'Service description is required';

    // Estimated cost validation (if provided)
    if (estimatedCost && (isNaN(Number(estimatedCost)) || Number(estimatedCost) < 0)) {
      newErrors.estimatedCost = 'Invalid cost amount';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const formData: AppointmentFormData = {
      customer: {
        name: customerName.trim(),
        email: customerEmail.trim(),
        phone: customerPhone.trim(),
        address: customerAddress.trim() || undefined,
      },
      vehicle: {
        make: vehicleMake.trim(),
        model: vehicleModel.trim(),
        year: Number(vehicleYear),
        vin: vehicleVin.trim() || undefined,
        mileage: Number(vehicleMileage),
        unitId: vehicleUnitId.trim() || undefined,
      },
      appointmentDate,
      appointmentTime,
      duration: Number(duration),
      serviceType: serviceType as AppointmentFormData['serviceType'],
      priority: priority as AppointmentFormData['priority'],
      description: description.trim(),
      requestedServices: requestedServices
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s.length > 0),
      estimatedCost: estimatedCost ? Number(estimatedCost) : undefined,
      assignedTechnician: assignedTechnician.trim() || undefined,
      technicianNotes: technicianNotes.trim() || undefined,
      status: status as AppointmentFormData['status'],
      notes: notes.trim() || undefined,
    };

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Customer Information */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <User className="h-5 w-5 text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-900">Customer Information</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Input
              label="Name"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              error={errors.customerName}
              placeholder="John Doe"
            />
          </div>
          <div>
            <Input
              label="Email"
              type="email"
              required
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              error={errors.customerEmail}
              placeholder="john.doe@example.com"
            />
          </div>
          <div>
            <Input
              label="Phone"
              type="tel"
              required
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              error={errors.customerPhone}
              placeholder="(555) 123-4567"
            />
          </div>
          <div>
            <Input
              label="Address (Optional)"
              value={customerAddress}
              onChange={(e) => setCustomerAddress(e.target.value)}
              placeholder="123 Main St, City, State"
            />
          </div>
        </div>
      </div>

      {/* Vehicle Information */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <Car className="h-5 w-5 text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-900">Vehicle Information</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Input
              label="Make"
              required
              value={vehicleMake}
              onChange={(e) => setVehicleMake(e.target.value)}
              error={errors.vehicleMake}
              placeholder="Toyota"
            />
          </div>
          <div>
            <Input
              label="Model"
              required
              value={vehicleModel}
              onChange={(e) => setVehicleModel(e.target.value)}
              error={errors.vehicleModel}
              placeholder="Camry"
            />
          </div>
          <div>
            <Input
              label="Year"
              type="number"
              required
              value={vehicleYear}
              onChange={(e) => setVehicleYear(e.target.value)}
              error={errors.vehicleYear}
              placeholder="2024"
              min="1900"
              max={new Date().getFullYear() + 1}
            />
          </div>
          <div>
            <Input
              label="VIN (Optional)"
              value={vehicleVin}
              onChange={(e) => setVehicleVin(e.target.value.toUpperCase())}
              placeholder="1HGBH41JXMN109186"
              maxLength={17}
            />
          </div>
          <div>
            <Input
              label="Mileage"
              type="number"
              required
              value={vehicleMileage}
              onChange={(e) => setVehicleMileage(e.target.value)}
              error={errors.vehicleMileage}
              placeholder="50000"
              min="0"
            />
          </div>
          <div>
            <Input
              label="Unit ID (Optional)"
              value={vehicleUnitId}
              onChange={(e) => setVehicleUnitId(e.target.value)}
              placeholder="Link to existing unit"
            />
          </div>
        </div>
      </div>

      {/* Appointment Details */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="h-5 w-5 text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-900">Appointment Details</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Input
              label="Date"
              type="date"
              required
              value={appointmentDate}
              onChange={(e) => setAppointmentDate(e.target.value)}
              error={errors.appointmentDate}
            />
          </div>
          <div>
            <Input
              label="Time"
              type="time"
              required
              value={appointmentTime}
              onChange={(e) => setAppointmentTime(e.target.value)}
              error={errors.appointmentTime}
            />
          </div>
          <div>
            <Input
              label="Duration (minutes)"
              type="number"
              required
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              error={errors.duration}
              placeholder="60"
              min="15"
              step="15"
            />
          </div>
          <div>
            <Select
              label="Service Type"
              required
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value as ServiceType)}
              options={SERVICE_TYPES}
            />
          </div>
          <div>
            <Select
              label="Priority"
              required
              value={priority}
              onChange={(e) => setPriority(e.target.value as PriorityLevel)}
              options={PRIORITY_LEVELS}
            />
          </div>
        </div>
      </div>

      {/* Service Details */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <Wrench className="h-5 w-5 text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-900">Service Details</h3>
        </div>
        <div className="space-y-4">
          <div>
            <Textarea
              label="Description"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              error={errors.description}
              placeholder="Describe the service needed..."
              rows={3}
            />
          </div>
          <div>
            <Textarea
              label="Requested Services"
              value={requestedServices}
              onChange={(e) => setRequestedServices(e.target.value)}
              placeholder="Enter services separated by commas (e.g., Oil change, Filter replacement, Tire rotation)"
              rows={2}
              helperText="Separate multiple services with commas"
            />
          </div>
          <div>
            <Input
              label="Estimated Cost (Optional)"
              type="number"
              value={estimatedCost}
              onChange={(e) => setEstimatedCost(e.target.value)}
              error={errors.estimatedCost}
              placeholder="0.00"
              min="0"
              step="0.01"
            />
          </div>
        </div>
      </div>

      {/* Assignment */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <UserCog className="h-5 w-5 text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-900">Assignment</h3>
        </div>
        <div className="space-y-4">
          <div>
            <Input
              label="Assigned Technician (Optional)"
              value={assignedTechnician}
              onChange={(e) => setAssignedTechnician(e.target.value)}
              placeholder="Enter technician name"
            />
          </div>
          <div>
            <Textarea
              label="Technician Notes (Optional)"
              value={technicianNotes}
              onChange={(e) => setTechnicianNotes(e.target.value)}
              placeholder="Internal notes for the technician..."
              rows={3}
            />
          </div>
        </div>
      </div>

      {/* Status */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Status</h3>
        <div className="space-y-4">
          <div>
            <Select
              label="Status"
              required
              value={status}
              onChange={(e) => setStatus(e.target.value as AppointmentStatus)}
              options={APPOINTMENT_STATUSES}
            />
          </div>
          <div>
            <Textarea
              label="Notes (Optional)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Additional notes about this appointment..."
              rows={3}
            />
          </div>
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Saving...' : appointment ? 'Update Appointment' : 'Create Appointment'}
        </Button>
      </div>
    </form>
  );
}
