/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { View } from './types';
import { AuthProvider, useAuth } from './context';
import { MainLayout, ComingSoonView } from './layouts/MainLayout';
import { Dashboard, Rooms, Tenants, Payments, Notifications, Login } from './pages';

/**
 * Main App Content (wrapped with AuthProvider)
 */
function AppContent() {
  const [activeView, setActiveView] = useState<View>(View.DASHBOARD);
  const { isAdmin, isAuthenticated } = useAuth();

  const handleNotificationClick = () => {
    setActiveView(View.NOTIFICATIONS);
  };

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return <Login onLoginSuccess={setActiveView} />;
  }

  return (
    <MainLayout
      activeView={activeView}
      onNavigate={setActiveView}
      onNotificationClick={handleNotificationClick}
    >
      {activeView === View.DASHBOARD && <Dashboard />}
      {activeView === View.ROOMS && isAdmin && <Rooms />}
      {activeView === View.TENANTS && isAdmin && <Tenants />}
      {activeView === View.PAYMENTS && isAdmin && <Payments />}
      {activeView === View.NOTIFICATIONS && <Notifications />}
      {[View.MAINTENANCE, View.REPORTS, View.SETTINGS, View.HELP].includes(activeView) && (
        <ComingSoonView view={activeView} />
      )}
    </MainLayout>
  );
}

/**
 * Main App Component
 */
export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

function DashboardView() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-heading font-bold text-slate-900 tracking-tight">Dashboard Overview</h2>
          <p className="text-slate-500 mt-2 text-lg">Welcome back. Here's what's happening at KostConnect today.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm text-sm font-semibold hover:bg-slate-50 transition-all font-heading">
            <CalendarDays size={18} />
            This Month
            <ChevronDown size={16} />
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm text-sm font-semibold hover:bg-slate-50 transition-all font-heading">
            <Download size={18} />
            Export
          </button>
        </div>
      </div>

      {/* Stats Cards */}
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

      {/* Charts Section Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-heading font-bold text-slate-900">Occupancy Rate Trend</h3>
            <button className="p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-400">
              <MoreHorizontal size={20} />
            </button>
          </div>
          <div className="h-[300px] flex items-end justify-between px-4 pb-8 border-b border-l border-slate-100 relative">
            {/* Simple Grid Lines */}
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="absolute w-full h-[1px] bg-slate-50" style={{ bottom: `${i * 25}%` }} />
            ))}
            {/* Simple Faux Area Chart */}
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
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-heading font-bold text-slate-900">Monthly Income</h3>
            <button className="p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-400">
              <MoreHorizontal size={20} />
            </button>
          </div>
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
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-50 flex justify-between items-center">
          <h3 className="text-lg font-heading font-bold text-slate-900">Recent Transactions</h3>
          <button className="text-blue-600 text-sm font-semibold hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tenant</th>
                <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Room</th>
                <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date</th>
                <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Amount</th>
                <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {TENANTS.map((tenant) => (
                <tr key={tenant.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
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
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{tenant.room}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{tenant.joinDate}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-900">${(850 + (parseInt(tenant.id) * 70)).toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        tenant.paymentStatus === 'Paid'
                          ? 'bg-green-100 text-green-700'
                          : tenant.paymentStatus === 'Pending'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {tenant.paymentStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors hover:bg-white rounded-lg border border-transparent hover:border-slate-100">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function RoomsView() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-heading font-bold text-slate-900 tracking-tight">Room Management</h2>
          <p className="text-slate-500 mt-2 text-lg">Manage and monitor all property units.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm text-sm font-semibold hover:bg-slate-50 transition-all font-heading">
            <Download size={18} />
            Filters
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl shadow-md text-sm font-semibold hover:bg-blue-700 transition-all font-heading active:scale-95">
            <Plus size={18} />
            Add New Room
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status:</span>
          <div className="flex p-1 bg-slate-50 rounded-lg">
            {['All', 'Available', 'Occupied', 'Maintenance'].map((status) => (
              <button
                key={status}
                className={`px-3 py-1 text-xs rounded-md transition-all ${
                  status === 'All' ? 'bg-white shadow-sm text-blue-600 font-bold' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
        <div className="h-6 w-px bg-slate-100" />
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Type:</span>
          <button className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 rounded-lg transition-all">
            All Types
            <ChevronDown size={14} className="text-slate-400" />
          </button>
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {ROOMS.map((room) => (
          <div key={room.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer">
            <div className="h-48 bg-slate-100 relative overflow-hidden">
              {room.image ? (
                <img src={room.image} alt={room.unit} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-300">
                  <Bed size={48} className="opacity-20" />
                </div>
              )}
              <div
                className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${
                  room.status === 'Available'
                    ? 'bg-green-500/10 text-green-600 border border-green-500/20'
                    : 'bg-red-500/10 text-red-600 border border-red-500/20'
                }`}
              >
                {room.status}
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-lg font-heading font-bold text-slate-900">{room.unit}</h3>
                <p className="text-lg font-heading font-bold text-blue-600">
                  ${room.rent.toLocaleString()}<span className="text-xs text-slate-400 font-normal">/mo</span>
                </p>
              </div>
              <p className="text-sm text-slate-500 mb-6">{room.type}</p>
              
              <div className="pt-4 border-t border-slate-50 flex items-center justify-between text-slate-400">
                {room.status === 'Occupied' ? (
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-[10px] font-bold text-blue-600">
                      {room.tenant?.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="text-xs font-semibold text-slate-900">{room.tenant}</span>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-1">
                      <Maximize size={14} />
                      <span className="text-xs">{room.sqft} sqft</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bed size={14} />
                      <span className="text-xs">{room.bed} Bed</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Wrench size={14} />
                      <span className="text-xs">{room.bath} Bath</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TenantsView() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-heading font-bold text-slate-900 tracking-tight">Tenants</h2>
          <p className="text-slate-500 mt-2 text-lg">Manage your property residents and their payment statuses.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm text-sm font-semibold hover:bg-slate-50 transition-all font-heading">
            <Download size={18} />
            Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm text-sm font-semibold hover:bg-slate-50 transition-all font-heading">
            <Download size={18} />
            Export
          </button>
        </div>
      </div>

      {/* Tenant Table Container */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tenant Name</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Room</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Join Date</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Payment Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {TENANTS.map((tenant) => (
                <tr key={tenant.id} className="hover:bg-slate-50/30 transition-colors group">
                  <td className="px-6 py-4">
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
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-700 text-sm">{tenant.room}</td>
                  <td className="px-6 py-4 text-xs text-slate-500 font-medium">{tenant.joinDate}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        tenant.paymentStatus === 'Paid'
                          ? 'bg-green-100 text-green-700'
                          : tenant.paymentStatus === 'Pending'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {tenant.paymentStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-blue-600 font-bold hover:text-blue-800 transition-colors text-xs uppercase tracking-wider">
                      View Detail
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-slate-50 flex items-center justify-between text-slate-400 font-heading">
          <span className="text-sm">Showing 1 to {TENANTS.length} of 24 tenants</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-slate-100 rounded-lg text-sm disabled:opacity-50" disabled>Previous</button>
            <button className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm font-bold">1</button>
            <button className="px-3 py-1 border border-slate-100 rounded-lg text-sm hover:bg-slate-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PaymentsView() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-heading font-bold text-slate-900 tracking-tight">Payment Management</h2>
          <p className="text-slate-500 mt-2 text-lg">Overview of all tenant invoices and payment statuses.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm text-sm font-semibold hover:bg-slate-50 transition-all font-heading">
            <Download size={18} />
            Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl shadow-md text-sm font-semibold hover:bg-blue-700 transition-all font-heading active:scale-95">
            <CreditCard size={18} />
            Generate Invoice
          </button>
        </div>
      </div>

      {/* Payment Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard label="TOTAL COLLECTED" value="$45,200" icon={CreditCard} color="bg-green-50 text-green-600" trend={{ text: '12% this month', up: true }} />
        <StatCard label="PENDING PAYMENTS" value="$8,450" icon={CalendarDays} color="bg-amber-50 text-amber-600" />
        <StatCard label="LATE PAYMENTS" value="$3,100" icon={AlertCircle} color="bg-red-50 text-red-600" badge={{ text: '3 Overdue', color: 'bg-red-100 text-red-700' }} />
      </div>

      {/* Invoice Table Container */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-50 flex justify-between items-center">
          <h3 className="text-lg font-heading font-bold text-slate-900">Recent Invoices</h3>
          <select className="bg-slate-50 border-none rounded-xl text-sm font-semibold px-4 py-2 focus:ring-0">
            <option>All Statuses</option>
            <option>Paid</option>
            <option>Pending</option>
            <option>Late</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Invoice ID</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tenant</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Due Date</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Amount</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {TRANSACTIONS.map((invoice, i) => (
                <tr key={i} className="hover:bg-slate-50/30 transition-colors group">
                  <td className="px-6 py-4 font-bold text-slate-900 text-sm">#{invoice.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 text-[10px] font-bold">
                        {invoice.tenant.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-sm">{invoice.tenant}</div>
                        <div className="text-[10px] text-slate-400">{invoice.room}</div>
                      </div>
                    </div>
                  </td>
                  <td className={`px-6 py-4 text-sm ${invoice.status === 'Late' ? 'text-red-600 font-bold' : 'text-slate-500'}`}>
                    {invoice.date}
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-900 text-sm">${invoice.amount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        invoice.status === 'Paid'
                          ? 'bg-green-100 text-green-700'
                          : invoice.status === 'Pending'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {invoice.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-300 hover:text-slate-900">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function NotificationsView() {
  const [unreadCount, setUnreadCount] = useState(2);
  const markAsRead = () => setUnreadCount(0);

  return (
    <div className="max-w-4xl mx-auto py-10">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-heading font-bold text-slate-900 tracking-tight">Notifications</h1>
          <p className="text-slate-500 mt-2 text-lg">You have {unreadCount} unread messages.</p>
        </div>
        <button 
          onClick={markAsRead}
          className="bg-blue-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:bg-blue-700 active:scale-95 transition-all text-sm font-heading"
        >
          Mark all as read
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {NOTIFICATIONS.map((n, i) => (
          <div
            key={n.id}
            className={`flex items-start p-6 border-b border-slate-50 transition-colors cursor-pointer group ${
              n.unread && unreadCount > 0 ? 'bg-blue-50/50' : 'hover:bg-slate-50'
            }`}
          >
            {n.unread && unreadCount > 0 && <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-blue-600" />}
            <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 mr-6 ${
              n.type === 'payment' ? 'bg-amber-100 text-amber-600' : 
              n.type === 'maintenance' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
            }`}>
              {n.type === 'payment' ? <CreditCard size={24} /> : 
               n.type === 'maintenance' ? <Wrench size={24} /> : <CheckCircle2 size={24} />}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h3 className={`font-heading font-bold transition-colors group-hover:text-blue-600 ${
                  n.unread && unreadCount > 0 ? 'text-slate-900' : 'text-slate-700'
                }`}>
                  {n.title}
                </h3>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{n.time}</span>
              </div>
              <p className="text-slate-500 leading-relaxed text-base">{n.message}</p>
              {n.title === 'Rent Due Reminder' && (
                <button className="mt-4 flex items-center gap-2 text-xs font-bold text-blue-600 border border-blue-200 px-4 py-2 rounded-full hover:bg-blue-600 hover:text-white transition-all active:scale-95">
                  Pay Now <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-10">
        <p className="text-slate-400 text-sm">You're all caught up!</p>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon: Icon, color, badge, trend }: any) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-4 relative overflow-hidden group hover:shadow-md transition-all duration-300">
      <div className="absolute top-0 right-0 p-8 opacity-5 transform group-hover:scale-125 transition-transform duration-500">
        <Icon size={72} />
      </div>
      <div className="flex items-center gap-3">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${color}`}>
          <Icon size={18} />
        </div>
        <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">{label}</span>
      </div>
      <div className="flex items-end justify-between relative z-10">
        <div className="text-3xl font-heading font-bold text-slate-900">{value}</div>
        {badge && (
          <span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${badge.color}`}>
            {badge.text}
          </span>
        )}
        {trend && (
          <span className={`flex items-center gap-1 text-[10px] font-bold ${trend.up ? 'text-green-600' : 'text-red-600'}`}>
            {trend.up ? <ArrowUp size={12} strokeWidth={3} /> : null}
            {trend.text}
          </span>
        )}
      </div>
    </div>
  );
}
