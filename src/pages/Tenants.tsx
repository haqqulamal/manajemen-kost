import React from 'react';
import { Download } from 'lucide-react';
import { Card, CardHeader, Badge, Table, TableHead, TableBody, TableRow, TableHeaderCell, TableCell, Button } from '../components/ui';
import { Tenant } from '../types';

const MOCK_TENANTS: Tenant[] = [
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

interface TenantsProps {
  tenants?: Tenant[];
  loading?: boolean;
}

export const Tenants: React.FC<TenantsProps> = ({ tenants = MOCK_TENANTS, loading = false }) => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-heading font-bold text-slate-900 tracking-tight">Tenants</h2>
          <p className="text-slate-500 mt-2 text-lg">Manage your property residents and their payment statuses.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" size="md">
            <Download size={18} />
            Filter
          </Button>
          <Button variant="secondary" size="md">
            <Download size={18} />
            Export
          </Button>
        </div>
      </div>

      {/* Tenant Table Container */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHead>
              <tr className="bg-slate-50/50">
                <TableHeaderCell>Tenant Name</TableHeaderCell>
                <TableHeaderCell>Room</TableHeaderCell>
                <TableHeaderCell>Join Date</TableHeaderCell>
                <TableHeaderCell>Payment Status</TableHeaderCell>
                <TableHeaderCell className="text-right">Action</TableHeaderCell>
              </tr>
            </TableHead>
            <TableBody>
              {tenants.map((tenant) => (
                <TableRow key={tenant.id}>
                  <TableCell className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold overflow-hidden border border-blue-100">
                        {tenant.avatar ? (
                          <img src={tenant.avatar} alt={tenant.name} className="w-full h-full object-cover" />
                        ) : (
                          tenant.name.split(' ').map(n => n[0]).join('')
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{tenant.name}</div>
                        <div className="text-xs text-slate-400 tracking-tight">{tenant.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-semibold text-slate-700 text-sm">{tenant.room}</TableCell>
                  <TableCell className="text-xs text-slate-500 font-medium">{tenant.joinDate}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        tenant.paymentStatus === 'Paid'
                          ? 'success'
                          : tenant.paymentStatus === 'Pending'
                          ? 'warning'
                          : 'danger'
                      }
                    >
                      {tenant.paymentStatus}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-right">
                    <button className="text-blue-600 font-bold hover:text-blue-800 transition-colors text-xs uppercase tracking-wider">
                      View Detail
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="px-6 py-4 border-t border-slate-50 flex items-center justify-between text-slate-400 font-heading">
          <span className="text-sm">Showing 1 to {tenants.length} of 24 tenants</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-slate-100 rounded-lg text-sm disabled:opacity-50" disabled>Previous</button>
            <button className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm font-bold">1</button>
            <button className="px-3 py-1 border border-slate-100 rounded-lg text-sm hover:bg-slate-50">Next</button>
          </div>
        </div>
      </Card>
    </div>
  );
};
