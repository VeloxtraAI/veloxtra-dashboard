'use client';

import { Part } from '@/types/part';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { formatCurrency } from '@/lib/utils';
import { STATUS_COLORS } from '@/lib/constants';
import { Eye, Edit, Trash2, AlertTriangle, Package } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface PartCardProps {
  part: Part;
  onDelete: (id: string) => void;
}

export function PartCard({ part, onDelete }: PartCardProps) {
  const router = useRouter();
  const isLowStock = part.available <= part.reorderLevel;
  const isOutOfStock = part.available <= 0;

  const handleView = () => {
    router.push(`/parts/${part.id}`);
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    router.push(`/parts/${part.id}/edit`);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this part?')) {
      onDelete(part.id);
    }
  };

  const getStockBadge = () => {
    if (isOutOfStock) {
      return <Badge variant="out-of-stock">Out of Stock</Badge>;
    }
    if (isLowStock) {
      return <Badge variant="low-stock">Low Stock</Badge>;
    }
    return <Badge variant="in-stock">In Stock</Badge>;
  };

  return (
    <Card
      className={`hover:shadow-md transition-shadow cursor-pointer ${
        isLowStock ? 'border-warning-300 bg-warning-50' : ''
      }`}
      onClick={handleView}
    >
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Package className="h-5 w-5 text-gray-400" />
              <span className="font-mono text-sm font-semibold text-gray-900">
                {part.partNumber}
              </span>
            </div>
            <h3 className="text-lg font-bold text-gray-900">{part.name}</h3>
          </div>
          {isLowStock && (
            <AlertTriangle className="h-5 w-5 text-warning-600 flex-shrink-0" />
          )}
        </div>

        {/* Category and Condition */}
        <div className="flex gap-2 flex-wrap">
          <Badge variant="active">{part.category.replace('-', ' ')}</Badge>
          <Badge variant="inactive" className="capitalize">{part.condition}</Badge>
        </div>

        {/* Manufacturer */}
        <div>
          <p className="text-sm text-gray-500">Manufacturer</p>
          <p className="text-sm font-medium text-gray-900">{part.manufacturer}</p>
        </div>

        {/* Stock Information */}
        <div className="grid grid-cols-3 gap-2 p-3 bg-gray-50 rounded-lg">
          <div className="text-center">
            <p className="text-xs text-gray-500">In Stock</p>
            <p className="text-lg font-bold text-gray-900">{part.inStock}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500">Reserved</p>
            <p className="text-lg font-bold text-gray-900">{part.reserved}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500">Available</p>
            <p className={`text-lg font-bold ${isLowStock ? 'text-warning-700' : 'text-success-700'}`}>
              {part.available}
            </p>
          </div>
        </div>

        {/* Stock Status Badge */}
        <div className="flex justify-center">
          {getStockBadge()}
        </div>

        {/* Price and Status */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-200">
          <div>
            <p className="text-xs text-gray-500">Price</p>
            <p className="text-xl font-bold text-primary-600">
              {formatCurrency(part.price)}
            </p>
          </div>
          <Badge className={STATUS_COLORS[part.status]}>
            {part.status}
          </Badge>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-3 border-t border-gray-200">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={handleView}
          >
            <Eye className="h-4 w-4 mr-1" />
            View
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={handleEdit}
          >
            <Edit className="h-4 w-4 mr-1" />
            Edit
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleDelete}
          >
            <Trash2 className="h-4 w-4 text-danger-600" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
