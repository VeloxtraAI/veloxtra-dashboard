'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useUnits } from '@/hooks/useUnits';
import { useToast } from '@/hooks/useToast';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import Modal from '@/components/ui/Modal';
import Toast from '@/components/ui/Toast';
import { formatCurrency, formatDate, formatVIN } from '@/lib/utils';
import { STATUS_COLORS } from '@/lib/constants';
import { ArrowLeft, Edit, Trash2, Car } from 'lucide-react';
import Link from 'next/link';

export default function UnitDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { getUnitById, deleteUnit } = useUnits();
  const { toasts, success, error, removeToast } = useToast();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const unit = getUnitById(params.id as string);

  if (!unit) {
    return (
      <div className="space-y-6">
        <div>
          <Link
            href="/units"
            className="inline-flex items-center text-sm text-primary-600 hover:text-primary-700 mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Units
          </Link>
        </div>
        <Card className="p-12 text-center">
          <p className="text-gray-500">Unit not found</p>
          <Button
            variant="outline"
            onClick={() => router.push('/units')}
            className="mt-4"
          >
            Return to Units
          </Button>
        </Card>
      </div>
    );
  }

  const handleEdit = () => {
    router.push(`/units/${unit.id}/edit`);
  };

  const handleDelete = () => {
    const deleted = deleteUnit(unit.id);
    if (deleted) {
      success('Unit deleted successfully');
      setTimeout(() => {
        router.push('/units');
      }, 500);
    } else {
      error('Failed to delete unit');
    }
    setShowDeleteModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/units"
          className="inline-flex items-center text-sm text-primary-600 hover:text-primary-700 mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Units
        </Link>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {unit.year} {unit.make} {unit.model}
            </h1>
            {unit.trim && (
              <p className="text-xl text-gray-500 mt-1">{unit.trim}</p>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleEdit}>
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowDeleteModal(true)}
            >
              <Trash2 className="h-4 w-4 mr-2 text-danger-600" />
              Delete
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Image and Price */}
        <div className="lg:col-span-1 space-y-6">
          {/* Image */}
          <Card>
            <div className="bg-gray-100 h-64 flex items-center justify-center rounded-lg">
              {unit.images && unit.images.length > 0 ? (
                <img
                  src={unit.images[0]}
                  alt={`${unit.year} ${unit.make} ${unit.model}`}
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <Car className="h-24 w-24 text-gray-400" />
              )}
            </div>
          </Card>

          {/* Price Card */}
          <Card className="p-6">
            <h2 className="text-sm font-medium text-gray-500 mb-2">Sale Price</h2>
            <p className="text-3xl font-bold text-primary-600">
              {formatCurrency(unit.salePrice)}
            </p>
            {unit.msrp !== unit.salePrice && (
              <p className="text-sm text-gray-500 mt-2">
                MSRP: <span className="line-through">{formatCurrency(unit.msrp)}</span>
              </p>
            )}
          </Card>

          {/* Status Badges */}
          <Card className="p-6">
            <div className="space-y-3">
              <div>
                <span className="text-sm text-gray-500">Condition:</span>
                <Badge className="ml-2 capitalize">{unit.condition}</Badge>
              </div>
              <div>
                <span className="text-sm text-gray-500">Status:</span>
                <Badge className={`ml-2 ${STATUS_COLORS[unit.status]}`}>
                  {unit.status}
                </Badge>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column - Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Identification */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Identification</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">VIN</p>
                <p className="font-mono font-medium">{formatVIN(unit.vin)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Stock Number</p>
                <p className="font-medium">{unit.stockNumber}</p>
              </div>
            </div>
          </Card>

          {/* Specifications */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Type</p>
                <p className="font-medium capitalize">{unit.type}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Mileage</p>
                <p className="font-medium">{unit.mileage.toLocaleString()} miles</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Exterior Color</p>
                <p className="font-medium">{unit.exteriorColor}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Interior Color</p>
                <p className="font-medium">{unit.interiorColor}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Fuel Type</p>
                <p className="font-medium capitalize">{unit.fuelType}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Transmission</p>
                <p className="font-medium capitalize">{unit.transmission}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Drivetrain</p>
                <p className="font-medium uppercase">{unit.drivetrain}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Engine</p>
                <p className="font-medium">{unit.engine}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="font-medium">{unit.location}</p>
              </div>
            </div>
          </Card>

          {/* Features */}
          {unit.features && unit.features.length > 0 && (
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Features</h2>
              <div className="flex flex-wrap gap-2">
                {unit.features.map((feature, index) => (
                  <Badge key={index} className="bg-gray-100 text-gray-700 border-gray-300">
                    {feature}
                  </Badge>
                ))}
              </div>
            </Card>
          )}

          {/* Description */}
          {unit.description && (
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Description</h2>
              <p className="text-gray-700 whitespace-pre-line">{unit.description}</p>
            </Card>
          )}

          {/* Timestamps */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Record Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Created</p>
                <p className="font-medium">{formatDate(unit.createdAt)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Last Updated</p>
                <p className="font-medium">{formatDate(unit.updatedAt)}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Unit"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            Are you sure you want to delete this unit? This action cannot be undone.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="font-medium">
              {unit.year} {unit.make} {unit.model}
            </p>
            <p className="text-sm text-gray-500">Stock # {unit.stockNumber}</p>
            <p className="text-sm text-gray-500">VIN: {unit.vin}</p>
          </div>
          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => setShowDeleteModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleDelete}
            >
              Delete Unit
            </Button>
          </div>
        </div>
      </Modal>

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
