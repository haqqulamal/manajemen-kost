/**
 * Common constants
 */

export const PAYMENT_STATUS_COLORS = {
  Paid: 'bg-green-100 text-green-700',
  Pending: 'bg-amber-100 text-amber-700',
  Late: 'bg-red-100 text-red-700',
  Overdue: 'bg-red-100 text-red-700',
} as const;

export const ROOM_STATUS_COLORS = {
  Available: 'bg-green-500/10 text-green-600 border border-green-500/20',
  Occupied: 'bg-red-500/10 text-red-600 border border-red-500/20',
  Maintenance: 'bg-amber-500/10 text-amber-600 border border-amber-500/20',
} as const;

export const NOTIFICATION_TYPE_COLORS = {
  payment: 'bg-amber-100 text-amber-600',
  maintenance: 'bg-blue-100 text-blue-600',
  system: 'bg-green-100 text-green-600',
} as const;

export const DEFAULT_PAGE_SIZE = 20;
export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
