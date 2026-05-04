import React, { useState } from 'react';
import { CreditCard, Wrench, CheckCircle2, ArrowRight } from 'lucide-react';
import { Card, Button } from '../components/ui';
import { Notification } from '../types';

const MOCK_NOTIFICATIONS: Notification[] = [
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

interface NotificationsProps {
  notifications?: Notification[];
  loading?: boolean;
}

export const Notifications: React.FC<NotificationsProps> = ({ notifications = MOCK_NOTIFICATIONS, loading = false }) => {
  const [unreadCount, setUnreadCount] = useState(2);
  const markAsRead = () => setUnreadCount(0);

  return (
    <div className="max-w-4xl mx-auto py-10">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-heading font-bold text-slate-900 tracking-tight">Notifications</h1>
          <p className="text-slate-500 mt-2 text-lg">You have {unreadCount} unread messages.</p>
        </div>
        <Button variant="primary" onClick={markAsRead}>
          Mark all as read
        </Button>
      </div>

      <Card>
        {notifications.map((n, i) => (
          <div
            key={n.id}
            className={`flex items-start p-6 ${i !== notifications.length - 1 ? 'border-b border-slate-50' : ''} transition-colors cursor-pointer group ${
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
      </Card>
      <div className="text-center mt-10">
        <p className="text-slate-400 text-sm">You're all caught up!</p>
      </div>
    </div>
  );
};
