// Base entity interface that all entities extend
export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

// Common status types
export type Status = 'active' | 'inactive' | 'archived';

// Pagination parameters
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// Paginated response
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Filter params (generic)
export interface FilterParams {
  search?: string;
  status?: Status;
  [key: string]: string | number | boolean | undefined;
}
