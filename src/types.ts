/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum View {
  DASHBOARD = 'dashboard',
  ROOMS = 'rooms',
  TENANTS = 'tenants',
  PAYMENTS = 'payments',
  MAINTENANCE = 'maintenance',
  REPORTS = 'reports',
  SETTINGS = 'settings',
  HELP = 'help',
  NOTIFICATIONS = 'notifications'
}

export interface Tenant {
  id: string;
  name: string;
  email: string;
  room: string;
  joinDate: string;
  paymentStatus: 'Paid' | 'Pending' | 'Late' | 'Overdue';
  avatar?: string;
}

export interface Room {
  id: string;
  unit: string;
  type: string;
  status: 'Available' | 'Occupied' | 'Maintenance';
  rent: number;
  sqft: number;
  bed: number;
  bath: number;
  image?: string;
  tenant?: string;
}

export interface Transaction {
  id: string;
  tenant: string;
  room: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue' | 'Late';
  avatar?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'payment' | 'maintenance' | 'system';
  unread: boolean;
}
