'use client';

import { useState } from 'react';
import { Part } from '@/types/part';
import { Table, TableHeader, TableHeaderCell, TableBody, TableRow, TableCell } from '@/components/ui/Table';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { formatCurrency } from '@/lib/utils';
import { STATUS_COLORS } from '@/lib/constants';
import { Eye, Edit, Trash2, ChevronUp, ChevronDown, AlertTriangle } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface PartTableProps {
  parts: Part[];
  onDelete: (id: string) => void;
}

type SortField = 'partNumber' | 'name' | 'category' | 'manufacturer' | 'available' | 'price';
type SortDirection = 'asc' | 'desc';

export function PartTable({ parts, onDelete }: PartTableProps) {
  const router = useRouter();
  const [sortField, setSortField] = useState<SortField>('partNumber');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedParts = [...parts].sort((a, b) => {
    let aValue: string | number = a[sortField];
    let bValue: string | number = b[sortField];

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
    router.push(`/parts/${id}`);
  };

  const handleEdit = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    router.push(`/parts/${id}/edit`);
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this part?')) {
      onDelete(id);
    }
  };

  const handleView = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    router.push(`/parts/${id}`);
  };

  const getStockBadge = (part: Part) => {
    if (part.available <= 0) {
      return <Badge variant="out-of-stock">Out of Stock</Badge>;
    }
    if (part.available <= part.reorderLevel) {
      return <Badge variant="low-stock">Low Stock</Badge>;
    }
    return <Badge variant="in-stock">In Stock</Badge>;
  };

  if (parts.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
        <p className="text-gray-500">No parts found. Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
      <Table>
        <TableHeader>
          <TableHeaderCell
            sortable
            sortDirection={sortField === 'partNumber' ? sortDirection : null}
            onSort={() => handleSort('partNumber')}
          >
            Part #
          </TableHeaderCell>
          <TableHeaderCell
            sortable
            sortDirection={sortField === 'name' ? sortDirection : null}
            onSort={() => handleSort('name')}
          >
            Name
          </TableHeaderCell>
          <TableHeaderCell
            sortable
            sortDirection={sortField === 'category' ? sortDirection : null}
            onSort={() => handleSort('category')}
          >
            Category
          </TableHeaderCell>
          <TableHeaderCell
            sortable
            sortDirection={sortField === 'manufacturer' ? sortDirection : null}
            onSort={() => handleSort('manufacturer')}
          >
            Manufacturer
          </TableHeaderCell>
          <TableHeaderCell className="text-center">In Stock</TableHeaderCell>
          <TableHeaderCell
            sortable
            sortDirection={sortField === 'available' ? sortDirection : null}
            onSort={() => handleSort('available')}
            className="text-center"
          >
            Available
          </TableHeaderCell>
          <TableHeaderCell
            sortable
            sortDirection={sortField === 'price' ? sortDirection : null}
            onSort={() => handleSort('price')}
            className="text-right"
          >
            Price
          </TableHeaderCell>
          <TableHeaderCell className="text-right">Actions</TableHeaderCell>
        </TableHeader>
        <TableBody>
          {sortedParts.map((part) => {
            const isLowStock = part.available <= part.reorderLevel;
            return (
              <TableRow
                key={part.id}
                onClick={() => handleRowClick(part.id)}
                className={`cursor-pointer hover:bg-gray-50 ${isLowStock ? 'bg-warning-50' : ''}`}
              >
                <TableCell className="font-medium font-mono text-sm">
                  {part.partNumber}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {isLowStock && (
                      <AlertTriangle className="h-4 w-4 text-warning-600" />
                    )}
                    {part.name}
                  </div>
                </TableCell>
                <TableCell className="capitalize">
                  <Badge variant="active">{part.category.replace('-', ' ')}</Badge>
                </TableCell>
                <TableCell>{part.manufacturer}</TableCell>
                <TableCell className="text-center font-semibold">
                  {part.inStock}
                </TableCell>
                <TableCell className="text-center">
                  <div className="flex flex-col items-center gap-1">
                    <span className={`font-semibold ${isLowStock ? 'text-warning-700' : ''}`}>
                      {part.available}
                    </span>
                    {getStockBadge(part)}
                  </div>
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {formatCurrency(part.price)}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => handleView(e, part.id)}
                      title="View details"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => handleEdit(e, part.id)}
                      title="Edit part"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => handleDelete(e, part.id)}
                      title="Delete part"
                    >
                      <Trash2 className="h-4 w-4 text-danger-600" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
