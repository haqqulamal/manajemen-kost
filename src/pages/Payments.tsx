import React from 'react';
import { Download, MoreVertical, CreditCard, CalendarDays, AlertCircle } from 'lucide-react';
import { Button, Card, CardHeader, StatCard, Badge, Table, TableHead, TableBody, TableRow, TableHeaderCell, TableCell } from '../components/ui';
import { Transaction } from '../types';

const MOCK_TRANSACTIONS: Transaction[] = [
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

interface PaymentsProps {
  transactions?: Transaction[];
  loading?: boolean;
}

export const Payments: React.FC<PaymentsProps> = ({ transactions = MOCK_TRANSACTIONS, loading = false }) => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-heading font-bold text-slate-900 tracking-tight">Payment Management</h2>
          <p className="text-slate-500 mt-2 text-lg">Overview of all tenant invoices and payment statuses.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" size="md">
            <Download size={18} />
            Filter
          </Button>
          <Button variant="primary" size="md">
            <CreditCard size={18} />
            Generate Invoice
          </Button>
        </div>
      </div>

      {/* Payment Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          label="TOTAL COLLECTED" 
          value="$45,200" 
          icon={CreditCard} 
          color="bg-green-50 text-green-600" 
          trend={{ text: '12% this month', up: true }} 
        />
        <StatCard 
          label="PENDING PAYMENTS" 
          value="$8,450" 
          icon={CalendarDays} 
          color="bg-amber-50 text-amber-600" 
        />
        <StatCard 
          label="LATE PAYMENTS" 
          value="$3,100" 
          icon={AlertCircle} 
          color="bg-red-50 text-red-600" 
          badge={{ text: '3 Overdue', color: 'bg-red-100 text-red-700' }} 
        />
      </div>

      {/* Invoice Table Container */}
      <Card>
        <CardHeader className="flex justify-between items-center">
          <h3 className="text-lg font-heading font-bold text-slate-900">Recent Invoices</h3>
          <select className="bg-slate-50 border-none rounded-xl text-sm font-semibold px-4 py-2 focus:ring-0">
            <option>All Statuses</option>
            <option>Paid</option>
            <option>Pending</option>
            <option>Late</option>
          </select>
        </CardHeader>
        <div className="overflow-x-auto">
          <Table>
            <TableHead>
              <tr className="bg-slate-50/50">
                <TableHeaderCell>Invoice ID</TableHeaderCell>
                <TableHeaderCell>Tenant</TableHeaderCell>
                <TableHeaderCell>Due Date</TableHeaderCell>
                <TableHeaderCell>Amount</TableHeaderCell>
                <TableHeaderCell>Status</TableHeaderCell>
                <th className="px-6 py-3" />
              </tr>
            </TableHead>
            <TableBody>
              {transactions.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-bold text-slate-900 text-sm">#{invoice.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 text-[10px] font-bold">
                        {invoice.tenant.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-sm">{invoice.tenant}</div>
                        <div className="text-[10px] text-slate-400">{invoice.room}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className={`text-sm ${invoice.status === 'Late' ? 'text-red-600 font-bold' : 'text-slate-500'}`}>
                    {invoice.date}
                  </TableCell>
                  <TableCell className="font-bold text-slate-900 text-sm">${invoice.amount.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        invoice.status === 'Paid'
                          ? 'success'
                          : invoice.status === 'Pending'
                          ? 'warning'
                          : 'danger'
                      }
                    >
                      {invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-300 hover:text-slate-900">
                      <MoreVertical size={16} />
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
};
