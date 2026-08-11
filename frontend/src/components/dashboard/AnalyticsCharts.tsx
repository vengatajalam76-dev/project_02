import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { ResponsiveContainer, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { BarChart2, LineChart as LineChartIcon } from 'lucide-react';
import { cn } from '../../utils/cn';

interface ChartData {
  name: string;
  appointments: number;
  completed: number;
  cancelled: number;
}

interface AnalyticsChartsProps {
  data: ChartData[];
  revenueData: { name: string; value: number }[];
}

export function AnalyticsCharts({ data, revenueData }: AnalyticsChartsProps) {
  const [chartType, setChartType] = useState<'line' | 'bar'>('line');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle>Appointment Analytics</CardTitle>
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button 
              onClick={() => setChartType('line')}
              className={cn("p-1.5 rounded-md transition-colors", chartType === 'line' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700')}
            >
              <LineChartIcon size={16} />
            </button>
            <button 
              onClick={() => setChartType('bar')}
              className={cn("p-1.5 rounded-md transition-colors", chartType === 'bar' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700')}
            >
              <BarChart2 size={16} />
            </button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[250px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'line' ? (
                <LineChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                  <Line type="monotone" dataKey="appointments" stroke="#3b82f6" strokeWidth={3} dot={false} />
                  <Line type="monotone" dataKey="completed" stroke="#10b981" strokeWidth={3} dot={false} />
                </LineChart>
              ) : (
                <BarChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', padding: '10px' }}
                    cursor={{ fill: '#f8fafc' }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="appointments" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="completed" fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="cancelled" fill="#ef4444" radius={[4, 4, 0, 0]} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle>Revenue Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row h-full items-center gap-6 mt-4">
            <div className="w-full md:w-1/2 space-y-4">
              <div className="bg-slate-50 p-4 rounded-xl">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Total Collected</p>
                <h4 className="text-3xl font-bold text-slate-800">
                  ₹{revenueData.reduce((acc, curr) => acc + curr.value, 0).toLocaleString()}
                </h4>
              </div>
              <div className="bg-warning-50 p-4 rounded-xl">
                <p className="text-xs font-semibold text-warning-700 uppercase tracking-wider mb-1">Pending Payments</p>
                <h4 className="text-xl font-bold text-warning-800">
                  ₹{(14500).toLocaleString()} {/* Mock for pending */}
                </h4>
              </div>
            </div>
            <div className="w-full md:w-1/2 h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} width={80} />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: any) => `₹${value.toLocaleString()}`}
                  />
                  <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
