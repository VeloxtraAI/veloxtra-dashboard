'use client';

import { useState } from 'react';
import { Unit } from '@/types/unit';
import { Table, TableHeader, TableHeaderCell, TableBody, TableRow, TableCell, TableEmpty } from '@/components/ui/Table';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { formatCurrency } from '@/lib/utils';
import { STATUS_COLORS } from '@/lib/constants';
import { Eye, Edit, Trash2, ChevronUp, ChevronDown } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface UnitTableProps {
  units: Unit[];
  onDelete: (id: string) => void;
}

type SortField = 'stockNumber' | 'make' | 'year' | 'condition' | 'salePrice';
type SortDirection = 'asc' | 'desc';

export function UnitTable({ units, onDelete }: UnitTableProps) {
  const router = useRouter();
  const [sortField, setSortField] = useState<SortField>('stockNumber');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedUnits = [...units].sort((a, b) => {
    let aValue: string | number = a[sortField];
    let bValue: string | number = b[sortField];

    // Special handling for make (include model)
    if (sortField === 'make') {
      aValue = `${a.make} ${a.model}`;
      bValue = `${b.make} ${b.model}`;
    }

    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortDirection === 'asc'
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    return sortDirection === 'asc'
      ? (aValue as number) - (bValue as number)
      : (bValue as number) - (aValue as number);
  });

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDirection === 'asc' ? (
      <ChevronUp className="h-4 w-4 inline ml-1" />
    ) : (
      <ChevronDown className="h-4 w-4 inline ml-1" />
    );
  };

  const handleRowClick = (id: string) => {
    router.push(`/units/${id}`);
  };

  const handleEdit = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    router.push(`/units/${id}/edit`);
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this unit?')) {
      onDelete(id);
    }
  };

  const handleView = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    router.push(`/units/${id}`);
  };

  if (units.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
        <p className="text-gray-500">No units found. Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
      <Table>
        <TableHeader>
          <TableHeaderCell
            sortable
            sortDirection={sortField === 'stockNumber' ? sortDirection : null}
            onSort={() => handleSort('stockNumber')}
          >
            Stock #
          </TableHeaderCell>
          <TableHeaderCell>VIN</TableHeaderCell>
          <TableHeaderCell
            sortable
            sortDirection={sortField === 'make' ? sortDirection : null}
            onSort={() => handleSort('make')}
          >
            Make/Model/Year
          </TableHeaderCell>
          <TableHeaderCell
            sortable
            sortDirection={sortField === 'condition' ? sortDirection : null}
            onSort={() => handleSort('condition')}
          >
            Condition
          </TableHeaderCell>
          <TableHeaderCell
            sortable
            sortDirection={sortField === 'salePrice' ? sortDirection : null}
            onSort={() => handleSort('salePrice')}
            className="text-right"
          >
            Price
          </TableHeaderCell>
          <TableHeaderCell className="text-right">Actions</TableHeaderCell>
        </TableHeader>
        <TableBody>
          {sortedUnits.map((unit) => (
            <TableRow
              key={unit.id}
              onClick={() => handleRowClick(unit.id)}
              className="cursor-pointer hover:bg-gray-50"
            >
              <TableCell className="font-medium">{unit.stockNumber}</TableCell>
              <TableCell className="font-mono text-sm">{unit.vin}</TableCell>
              <TableCell>
                {unit.year} {unit.make} {unit.model}
                {unit.trim && <span className="text-gray-500"> {unit.trim}</span>}
              </TableCell>
              <TableCell className="capitalize">{unit.condition}</TableCell>
              <TableCell className="text-right font-semibold">
                {formatCurrency(unit.salePrice)}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => handleView(e, unit.id)}
                    title="View details"
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => handleEdit(e, unit.id)}
                    title="Edit unit"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => handleDelete(e, unit.id)}
                    title="Delete unit"
                  >
                    <Trash2 className="h-4 w-4 text-danger-600" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
