import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LayoutDashboard } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { View } from '../types';

interface MainLayoutProps {
  activeView: View;
  onNavigate: (view: View) => void;
  onNotificationClick: () => void;
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  activeView,
  onNavigate,
  onNotificationClick,
  children,
}) => {
  return (
    <div className="flex min-h-screen bg-surface">
      {/* Sidebar */}
      <Sidebar activeView={activeView} onNavigate={onNavigate} />

      {/* Main Content */}
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        {/* Topbar */}
        <Topbar onNotificationClick={onNotificationClick} />

        {/* Content Area */}
        <main className="flex-1 pt-16 min-h-screen">
          <div className="p-8 max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeView}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
};

/**
 * Coming Soon Placeholder
 */
export const ComingSoonView: React.FC<{ view: string }> = ({ view }) => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <LayoutDashboard size={64} className="mb-4 opacity-20" />
    <h2 className="text-xl font-heading font-semibold text-slate-600 uppercase tracking-widest">
      {view} View Coming Soon
    </h2>
    <p className="mt-2">We are working hard to bring this feature to you.</p>
  </div>
);
