import React from 'react';
import { Bed, LayoutDashboard, Users, CreditCard, Wrench, BarChart3, Settings, HelpCircle, Plus, Bell } from 'lucide-react';
import { View } from '../types';
import { useAuth } from '../context';

export interface NavItem {
  view: View;
  icon: React.ComponentType<any>;
  label: string;
  adminOnly?: boolean;
}

const allNavItems: NavItem[] = [
  { view: View.DASHBOARD, icon: LayoutDashboard, label: 'Dashboard' },
  { view: View.ROOMS, icon: Bed, label: 'Rooms', adminOnly: true },
  { view: View.TENANTS, icon: Users, label: 'Tenants', adminOnly: true },
  { view: View.PAYMENTS, icon: CreditCard, label: 'Payments', adminOnly: true },
  { view: View.MAINTENANCE, icon: Wrench, label: 'Maintenance', adminOnly: true },
  { view: View.REPORTS, icon: BarChart3, label: 'Reports', adminOnly: true },
];

const bottomNavItems: NavItem[] = [
  { view: View.SETTINGS, icon: Settings, label: 'Settings' },
  { view: View.HELP, icon: HelpCircle, label: 'Help Center' },
];

interface SidebarProps {
  activeView: View;
  onNavigate: (view: View) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, onNavigate }) => {
  const { isAdmin } = useAuth();

  // Filter nav items based on role
  const navItems = allNavItems.filter(item => !item.adminOnly || isAdmin);

  const NavItemComponent = ({ view, icon: Icon, label }: NavItem) => (
    <button
      onClick={() => onNavigate(view)}
      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 ${
        activeView === view
          ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600 font-semibold'
          : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
      }`}
    >
      <Icon size={20} />
      <span className="font-heading text-sm">{label}</span>
    </button>
  );

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-slate-200 bg-white flex flex-col justify-between py-6 z-50">
      <div>
        <div className="px-6 mb-8 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-lg">
            <Bed size={24} />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-blue-600 font-heading">StayManage</h1>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
              {isAdmin ? 'Admin Portal' : 'Tenant Portal'}
            </p>
          </div>
        </div>

        {isAdmin && (
          <button className="mx-4 mb-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-heading text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-md active:scale-95">
            <Plus size={18} />
            Add New Booking
          </button>
        )}

        <nav className="px-3 space-y-1">
          {navItems.map((item) => (
            <NavItemComponent key={item.view} {...item} />
          ))}
        </nav>
      </div>

      <div className="px-3 space-y-1">
        <div className="h-px bg-slate-100 mx-3 mb-4" />
        {bottomNavItems.map((item) => (
          <NavItemComponent key={item.view} {...item} />
        ))}
      </div>
    </aside>
  );
};
