'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useParts } from '@/hooks/useParts';
import { useToast } from '@/hooks/useToast';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Toast from '@/components/ui/Toast';
import { formatCurrency, formatDate } from '@/lib/utils';
import { STATUS_COLORS } from '@/lib/constants';
import { ArrowLeft, Edit, Trash2, AlertTriangle, Package, MapPin, DollarSign, Box } from 'lucide-react';
import Link from 'next/link';

export default function PartDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { getPartById, deletePart } = useParts();
  const { toasts, success, error, removeToast } = useToast();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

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
          <p className="text-gray-500">The part you are looking for does not exist.</p>
        </Card>
      </div>
    );
  }

  const isLowStock = part.available <= part.reorderLevel;
  const isOutOfStock = part.available <= 0;

  const handleEdit = () => {
    router.push(`/parts/${part.id}/edit`);
  };

  const handleDeleteClick = () => {
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = () => {
    const deleted = deletePart(part.id);
    if (deleted) {
      success('Part deleted successfully');
      setTimeout(() => {
        router.push('/parts');
      }, 500);
    } else {
      error('Failed to delete part');
    }
    setShowDeleteModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/parts"
          className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Parts
        </Link>
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-900">{part.name}</h1>
              <Badge className={STATUS_COLORS[part.status]}>
                {part.status}
              </Badge>
            </div>
            <p className="text-gray-500 font-mono">{part.partNumber}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleEdit}>
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
            <Button variant="danger" onClick={handleDeleteClick}>
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </Button>
          </div>
        </div>
      </div>

      {/* Low Stock Warning Banner */}
      {isLowStock && (
        <div className={`${isOutOfStock ? 'bg-danger-50 border-danger-300' : 'bg-warning-50 border-warning-300'} border rounded-lg p-4`}>
          <div className="flex items-start gap-3">
            <AlertTriangle className={`h-5 w-5 ${isOutOfStock ? 'text-danger-600' : 'text-warning-600'} flex-shrink-0 mt-0.5`} />
            <div>
              <h3 className={`text-sm font-semibold ${isOutOfStock ? 'text-danger-900' : 'text-warning-900'}`}>
                {isOutOfStock ? 'Out of Stock' : 'Low Stock Warning'}
              </h3>
              <p className={`text-sm ${isOutOfStock ? 'text-danger-700' : 'text-warning-700'} mt-1`}>
                {isOutOfStock
                  ? 'This part is currently out of stock. Consider reordering immediately.'
                  : `Only ${part.available} unit${part.available !== 1 ? 's' : ''} available. Reorder level is ${part.reorderLevel}.`
                }
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Package className="h-5 w-5" />
              Basic Information
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Category</p>
                <p className="text-base font-medium text-gray-900 capitalize mt-1">
                  {part.category.replace('-', ' ')}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Condition</p>
                <p className="text-base font-medium text-gray-900 capitalize mt-1">
                  {part.condition}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Manufacturer</p>
                <p className="text-base font-medium text-gray-900 mt-1">
                  {part.manufacturer}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Part Number</p>
                <p className="text-base font-medium text-gray-900 font-mono mt-1">
                  {part.partNumber}
                </p>
              </div>
            </div>
            {part.description && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-500">Description</p>
                <p className="text-base text-gray-900 mt-1">{part.description}</p>
              </div>
            )}
          </Card>

          {/* Inventory Details */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Box className="h-5 w-5" />
              Inventory Details
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">In Stock</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{part.inStock}</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Reserved</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{part.reserved}</p>
              </div>
              <div className="text-center p-4 bg-success-50 rounded-lg">
                <p className="text-sm text-success-700">Available</p>
                <p className={`text-2xl font-bold mt-1 ${isLowStock ? 'text-warning-700' : 'text-success-700'}`}>
                  {part.available}
                </p>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-700">Reorder Level</p>
                <p className="text-2xl font-bold text-blue-900 mt-1">{part.reorderLevel}</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Reorder Quantity</span>
                <span className="text-base font-medium text-gray-900">{part.reorderQuantity} units</span>
              </div>
            </div>
          </Card>

          {/* Specifications */}
          {(part.compatibleMakes?.length || part.compatibleModels?.length || part.compatibleYears?.length) && (
            <Card>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Compatibility</h2>
              <div className="space-y-3">
                {part.compatibleMakes && part.compatibleMakes.length > 0 && (
                  <div>
                    <p className="text-sm text-gray-500">Compatible Makes</p>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {part.compatibleMakes.map((make, index) => (
                        <Badge key={index} variant="inactive">{make}</Badge>
                      ))}
                    </div>
                  </div>
                )}
                {part.compatibleModels && part.compatibleModels.length > 0 && (
                  <div>
                    <p className="text-sm text-gray-500">Compatible Models</p>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {part.compatibleModels.map((model, index) => (
                        <Badge key={index} variant="inactive">{model}</Badge>
                      ))}
                    </div>
                  </div>
                )}
                {part.compatibleYears && part.compatibleYears.length > 0 && (
                  <div>
                    <p className="text-sm text-gray-500">Compatible Years</p>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {part.compatibleYears.map((year, index) => (
                        <Badge key={index} variant="inactive">{year}</Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Card>
          )}

          {/* Notes */}
          {part.notes && (
            <Card>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Notes</h2>
              <p className="text-base text-gray-700 whitespace-pre-wrap">{part.notes}</p>
            </Card>
          )}
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          {/* Pricing */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Pricing
            </h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Cost</p>
                <p className="text-xl font-bold text-gray-900 mt-1">
                  {formatCurrency(part.cost)}
                </p>
              </div>
              <div className="pt-3 border-t border-gray-200">
                <p className="text-sm text-gray-500">Selling Price</p>
                <p className="text-2xl font-bold text-primary-600 mt-1">
                  {formatCurrency(part.price)}
                </p>
              </div>
              <div className="pt-3 border-t border-gray-200">
                <p className="text-sm text-gray-500">Margin</p>
                <p className="text-base font-medium text-success-700 mt-1">
                  {formatCurrency(part.price - part.cost)}
                  {part.cost > 0 && (
                    <span className="text-sm ml-2">
                      ({Math.round(((part.price - part.cost) / part.cost) * 100)}%)
                    </span>
                  )}
                </p>
              </div>
            </div>
          </Card>

          {/* Storage Location */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Storage Location
            </h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="text-base font-medium text-gray-900 mt-1">
                  {part.location}
                </p>
              </div>
              {part.binLocation && (
                <div>
                  <p className="text-sm text-gray-500">Bin Location</p>
                  <p className="text-base font-medium text-gray-900 mt-1">
                    {part.binLocation}
                  </p>
                </div>
              )}
            </div>
          </Card>

          {/* Timestamps */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Record Information</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Created</p>
                <p className="text-sm font-medium text-gray-900 mt-1">
                  {formatDate(part.createdAt, 'MMM dd, yyyy h:mm a')}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Last Updated</p>
                <p className="text-sm font-medium text-gray-900 mt-1">
                  {formatDate(part.updatedAt, 'MMM dd, yyyy h:mm a')}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Part"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            Are you sure you want to delete <span className="font-semibold">{part.name}</span>?
            This action cannot be undone.
          </p>
          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => setShowDeleteModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleDeleteConfirm}
            >
              Delete Part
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
