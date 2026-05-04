import React from 'react';
import { Download, Plus, ChevronDown, Bed, Maximize, Wrench } from 'lucide-react';
import { Button, Card, CardBody } from '../components/ui';
import { Room } from '../types';

const MOCK_ROOMS: Room[] = [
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

interface RoomsProps {
  rooms?: Room[];
  loading?: boolean;
}

export const Rooms: React.FC<RoomsProps> = ({ rooms = MOCK_ROOMS, loading = false }) => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-heading font-bold text-slate-900 tracking-tight">Room Management</h2>
          <p className="text-slate-500 mt-2 text-lg">Manage and monitor all property units.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="md">
            <Download size={18} />
            Filters
          </Button>
          <Button variant="primary" size="md">
            <Plus size={18} />
            Add New Room
          </Button>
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
        {rooms.map((room) => (
          <Card key={room.id} elevated className="overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer">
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
            <CardBody>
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
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
};
