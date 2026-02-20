'use client';

import { Unit } from '@/types/unit';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { formatCurrency } from '@/lib/utils';
import { STATUS_COLORS } from '@/lib/constants';
import { Eye, Edit, Trash2, Car } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface UnitCardProps {
  unit: Unit;
  onDelete: (id: string) => void;
}

export function UnitCard({ unit, onDelete }: UnitCardProps) {
  const router = useRouter();

  const handleView = (e: React.MouseEvent) => {
    e.stopPropagation();
    router.push(`/units/${unit.id}`);
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    router.push(`/units/${unit.id}/edit`);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this unit?')) {
      onDelete(unit.id);
    }
  };

  const handleCardClick = () => {
    router.push(`/units/${unit.id}`);
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer" onClick={handleCardClick}>
      {/* Image Placeholder */}
      <div className="bg-gray-100 h-48 flex items-center justify-center border-b border-gray-200">
        {unit.images && unit.images.length > 0 ? (
          <img
            src={unit.images[0]}
            alt={`${unit.year} ${unit.make} ${unit.model}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <Car className="h-16 w-16 text-gray-400" />
        )}
      </div>

      {/* Card Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          {unit.year} {unit.make} {unit.model}
        </h3>
        {unit.trim && (
          <p className="text-sm text-gray-500 mb-2">{unit.trim}</p>
        )}

        {/* Price */}
        <div className="mb-3">
          <p className="text-2xl font-bold text-primary-600">
            {formatCurrency(unit.salePrice)}
          </p>
          {unit.msrp !== unit.salePrice && (
            <p className="text-sm text-gray-500 line-through">
              MSRP: {formatCurrency(unit.msrp)}
            </p>
          )}
        </div>

        {/* Details */}
        <div className="space-y-1 mb-3 text-sm text-gray-600">
          <div className="flex justify-between">
            <span>Stock #:</span>
            <span className="font-medium">{unit.stockNumber}</span>
          </div>
          <div className="flex justify-between">
            <span>Mileage:</span>
            <span className="font-medium">{unit.mileage.toLocaleString()} mi</span>
          </div>
          <div className="flex justify-between">
            <span>Type:</span>
            <span className="font-medium capitalize">{unit.type}</span>
          </div>
        </div>

        {/* Badges */}
        <div className="flex gap-2 mb-4">
          <Badge className="capitalize">{unit.condition}</Badge>
          <Badge className={STATUS_COLORS[unit.status]}>
            {unit.status}
          </Badge>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 border-t border-gray-200 pt-3">
          <Button
            variant="outline"
            size="sm"
            onClick={handleView}
            className="flex-1"
          >
            <Eye className="h-4 w-4 mr-1" />
            View
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleEdit}
            className="flex-1"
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
