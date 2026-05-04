/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Tenant, Room, Transaction, Notification } from './types';

export const TENANTS: Tenant[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    email: 'sarah.j@example.com',
    room: 'A-102',
    joinDate: 'Oct 24, 2023',
    paymentStatus: 'Paid',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
  },
  {
    id: '2',
    name: 'Marcus Rodriguez',
    email: 'm.rod@example.com',
    room: 'B-205',
    joinDate: 'Oct 23, 2023',
    paymentStatus: 'Pending',
  },
  {
    id: '3',
    name: 'David Chen',
    email: 'david.chen@example.com',
    room: 'A-105',
    joinDate: 'Oct 21, 2023',
    paymentStatus: 'Overdue',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
  },
  {
    id: '4',
    name: 'Emma Wilson',
    email: 'emma.w@example.com',
    room: 'C-301',
    joinDate: 'Oct 20, 2023',
    paymentStatus: 'Paid',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
  }
];

export const ROOMS: Room[] = [
  {
    id: '101',
    unit: 'Unit 101',
    type: 'Studio Suite',
    status: 'Available',
    rent: 1200,
    sqft: 450,
    bed: 1,
    bath: 1,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '204',
    unit: 'Unit 204',
    type: '1 Bedroom Apt',
    status: 'Occupied',
    rent: 1850,
    sqft: 650,
    bed: 1,
    bath: 1,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800',
    tenant: 'Jane Doe',
  },
  {
    id: '305',
    unit: 'Unit 305',
    type: '2 Bedroom Penthouse',
    status: 'Occupied',
    rent: 2400,
    sqft: 1200,
    bed: 2,
    bath: 2,
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=800',
    tenant: 'Mike Smith',
  },
  {
    id: '112',
    unit: 'Unit 112',
    type: 'Studio Suite',
    status: 'Available',
    rent: 1150,
    sqft: 420,
    bed: 1,
    bath: 1,
  }
];

export const TRANSACTIONS: Transaction[] = [
  {
    id: 'INV-2023-001',
    tenant: 'Emily Johnson',
    room: 'Apt 4B',
    date: 'Oct 01, 2023',
    amount: 1200,
    status: 'Paid',
  },
  {
    id: 'INV-2023-002',
    tenant: 'Michael Smith',
    room: 'Apt 2A',
    date: 'Oct 05, 2023',
    amount: 950,
    status: 'Pending',
  },
  {
    id: 'INV-2023-003',
    tenant: 'Sarah Davis',
    room: 'Apt 7C',
    date: 'Sep 15, 2023',
    amount: 1450,
    status: 'Late',
  },
  {
    id: 'INV-2023-004',
    tenant: 'James Wilson',
    room: 'Apt 1B',
    date: 'Oct 01, 2023',
    amount: 1100,
    status: 'Paid',
  }
];

export const NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    title: 'Rent Due Reminder',
    message: 'Your rent for June is due in 3 days. Please ensure your payment method is up to date to avoid late fees.',
    time: 'TODAY, 9:00 AM',
    type: 'payment',
    unread: true,
  },
  {
    id: 'n2',
    title: 'Maintenance Update',
    message: 'Maintenance scheduled for room 101. A technician will arrive between 1:00 PM and 3:00 PM tomorrow to inspect the HVAC unit.',
    time: 'YESTERDAY',
    type: 'maintenance',
    unread: true,
  },
  {
    id: 'n3',
    title: 'Payment Verified',
    message: 'Payment for May verified. Thank you for your prompt transaction. A receipt has been sent to your registered email.',
    time: 'MAY 28',
    type: 'payment',
    unread: false,
  }
];
