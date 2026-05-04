import React, { useState, useEffect } from 'react';
import { MoreHorizontal, CalendarDays, Download, MoreVertical } from 'lucide-react';
import { Bed, Users, CreditCard } from 'lucide-react';
import { Card, CardHeader, CardBody, StatCard, Table, TableHead, TableBody, TableRow, TableHeaderCell, TableCell, Badge } from '../components/ui';
import { Tenant } from '../types';
import { useAuth } from '../context';

interface DashboardProps {
  tenants?: Tenant[];
  loading?: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({ tenants = [], loading = false }) => {
  const { isAdmin, user } = useAuth();
  const mockTenants = tenants.length > 0 ? tenants : [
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

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-heading font-bold text-slate-900 tracking-tight">
            {isAdmin ? 'Dashboard Overview' : `Welcome, ${user?.name}`}
          </h2>
          <p className="text-slate-500 mt-2 text-lg">
            {isAdmin 
              ? "Here's what's happening at KostConnect today."
              : 'Here are your personal booking details'}
          </p>
        </div>
        {isAdmin && (
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm text-sm font-semibold hover:bg-slate-50 transition-all font-heading">
              <CalendarDays size={18} />
              This Month
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm text-sm font-semibold hover:bg-slate-50 transition-all font-heading">
              <Download size={18} />
              Export
            </button>
          </div>
        )}
      </div>

      {/* Admin Dashboard Content */}
      {isAdmin ? (
        <>
          {/* Admin Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard label="TOTAL ROOMS" value="50" icon={Bed} color="bg-blue-50 text-blue-600" />
            <StatCard
              label="OCCUPIED ROOMS"
              value="42"
              icon={Users}
              color="bg-green-50 text-green-600"
              badge={{ text: '84% Rate', color: 'bg-green-100 text-green-700' }}
            />
            <StatCard
              label="MONTHLY REVENUE"
              value="$4,200"
              icon={CreditCard}
              color="bg-blue-600 text-white"
              trend={{ text: '5.2%', up: true }}
            />
            <StatCard label="ACTIVE TENANTS" value="42" icon={Users} color="bg-amber-50 text-amber-600" />
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader className="flex justify-between items-center">
                <h3 className="text-lg font-heading font-bold text-slate-900">Occupancy Rate Trend</h3>
                <button className="p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-400">
                  <MoreHorizontal size={20} />
                </button>
              </CardHeader>
              <CardBody>
                <div className="h-[300px] flex items-end justify-between px-4 pb-8 border-b border-l border-slate-100 relative">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="absolute w-full h-[1px] bg-slate-50" style={{ bottom: `${i * 25}%` }} />
                  ))}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2563eb" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,250 C50,200 100,230 150,150 C200,100 250,150 300,80 C350,50 400,100 450,50 C500,20 550,50 600,0 V300 H0 Z"
                      fill="url(#chartGradient)"
                      className="transition-all duration-1000"
                    />
                    <path
                      d="M0,250 C50,200 100,230 150,150 C200,100 250,150 300,80 C350,50 400,100 450,50 C500,20 550,50 600,0"
                      stroke="#2563eb"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                  {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month) => (
                    <span key={month} className="text-[10px] font-bold text-slate-400 tracking-wider">
                      {month}
                    </span>
                  ))}
                </div>
              </CardBody>
            </Card>

            <Card>
              <CardHeader className="flex justify-between items-center">
                <h3 className="text-lg font-heading font-bold text-slate-900">Monthly Income</h3>
                <button className="p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-400">
                  <MoreHorizontal size={20} />
                </button>
              </CardHeader>
              <CardBody>
                <div className="h-[300px] flex items-end justify-between gap-2">
                  {[40, 55, 45, 70, 85].map((height, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-4">
                      <div
                        className={`w-full rounded-t-lg transition-all duration-500 ${
                          i === 4 ? 'bg-blue-600 shadow-lg shadow-blue-200' : 'bg-slate-100 group-hover:bg-blue-100'
                        }`}
                        style={{ height: `${height}%` }}
                      />
                      <span className={`text-[10px] uppercase font-bold ${i === 4 ? 'text-slate-900' : 'text-slate-400'}`}>
                        {['Feb', 'Mar', 'Apr', 'May', 'Jun'][i]}
                      </span>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Transactions Table */}
          <Card>
            <CardHeader className="flex justify-between items-center">
              <h3 className="text-lg font-heading font-bold text-slate-900">Recent Transactions</h3>
              <button className="text-blue-600 text-sm font-semibold hover:underline">View All</button>
            </CardHeader>
            <div className="overflow-x-auto">
              <Table>
                <TableHead>
                  <tr className="bg-slate-50/50">
                    <TableHeaderCell>Tenant</TableHeaderCell>
                    <TableHeaderCell>Room</TableHeaderCell>
                    <TableHeaderCell>Date</TableHeaderCell>
                    <TableHeaderCell>Amount</TableHeaderCell>
                    <TableHeaderCell>Status</TableHeaderCell>
                    <th className="px-6 py-3" />
                  </tr>
                </TableHead>
                <TableBody>
                  {mockTenants.map((tenant) => (
                    <TableRow key={tenant.id}>
                      <TableCell className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold overflow-hidden border border-blue-100 text-xs">
                            {tenant.avatar ? (
                              <img src={tenant.avatar} alt={tenant.name} className="w-full h-full object-cover" />
                            ) : (
                              tenant.name.split(' ').map(n => n[0]).join('')
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 text-sm">{tenant.name}</p>
                            <p className="text-xs text-slate-500">{tenant.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{tenant.room}</TableCell>
                      <TableCell>{tenant.joinDate}</TableCell>
                      <TableCell className="font-bold text-slate-900">${(850 + (parseInt(tenant.id) * 70)).toFixed(2)}</TableCell>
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
                        <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors hover:bg-white rounded-lg border border-transparent hover:border-slate-100">
                          <MoreVertical size={16} />
                        </button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </>
      ) : (
        <>
          {/* Tenant Personal Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <h3 className="text-lg font-heading font-bold text-slate-900">Your Room Details</h3>
              </CardHeader>
              <CardBody>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                    <span className="text-slate-600">Room Unit</span>
                    <span className="font-heading font-semibold text-slate-900">Unit 204</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                    <span className="text-slate-600">Type</span>
                    <span className="font-heading font-semibold text-slate-900">1 Bedroom</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                    <span className="text-slate-600">Monthly Rent</span>
                    <span className="font-heading font-semibold text-slate-900">$1,850</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                    <span className="text-slate-600">Size</span>
                    <span className="font-heading font-semibold text-slate-900">650 sqft</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Amenities</span>
                    <span className="font-heading font-semibold text-slate-900">1 Bed, 1 Bath</span>
                  </div>
                </div>
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="text-lg font-heading font-bold text-slate-900">Payment Status</h3>
              </CardHeader>
              <CardBody>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-slate-600">Outstanding Balance</span>
                      <span className="font-heading font-bold text-lg text-amber-600">$0</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-100">
                    <Badge label="All Paid" color="bg-green-100 text-green-700" />
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
        </>
      )}
    </div>
  );
};
