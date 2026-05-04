import React from 'react';
import { ArrowUp } from 'lucide-react';
import { Card, CardBody } from './Card';

export interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ComponentType<any>;
  color: string;
  badge?: { text: string; color: string };
  trend?: { text: string; up: boolean };
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, icon: Icon, color, badge, trend }) => {
  const [bgColor, textColor] = color.split(' ');

  return (
    <Card elevated>
      <CardBody className={`${bgColor} rounded-2xl`}>
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className={`text-[10px] font-bold uppercase tracking-widest ${bgColor === 'bg-blue-600' ? 'text-white/70' : 'text-slate-500'}`}>
              {label}
            </p>
            <div className="flex items-center gap-2 mt-2">
              <h3 className={`text-2xl sm:text-3xl font-heading font-bold ${textColor}`}>{value}</h3>
              {badge && <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${badge.color}`}>{badge.text}</span>}
            </div>
            {trend && (
              <div className="flex items-center gap-1 mt-2">
                <ArrowUp size={14} className={trend.up ? 'text-green-600' : 'text-red-600 rotate-180'} />
                <span className={`text-xs font-semibold ${trend.up ? 'text-green-600' : 'text-red-600'}`}>{trend.text}</span>
              </div>
            )}
          </div>
          <Icon size={40} className={`${textColor} opacity-20`} />
        </div>
      </CardBody>
    </Card>
  );
};
