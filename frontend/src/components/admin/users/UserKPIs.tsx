import { Users, UserCheck, ShieldAlert, MonitorPlay, UserMinus } from 'lucide-react';
import { useAppStore } from '../../../store';
import { Card, CardContent } from '../../ui/Card';
import { cn } from '../../../utils/cn';

export function UserKPIs() {
  const store = useAppStore();

  const totalUsers = store.users.length;
  const activeUsers = store.users.filter(u => u.status === 'ACTIVE').length;
  const suspendedUsers = store.users.filter(u => u.status === 'SUSPENDED').length;
  const activeSessions = store.sessions.filter(s => s.status === 'ACTIVE').length;
  
  // Dummy logic for 'On Duty' and 'On Leave' until we expand shifts and leaves module fully
  const onDutyUsers = store.users.filter(u => u.status === 'ACTIVE' && u.shiftId).length; 
  const pendingRequests = store.accessRequests.filter(r => r.status === 'PENDING').length;

  const kpis = [
    { label: 'Total Users', value: totalUsers, icon: <Users size={20} />, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active', value: activeUsers, icon: <UserCheck size={20} />, color: 'text-success-600', bg: 'bg-success-50' },
    { label: 'On Duty', value: onDutyUsers, icon: <MonitorPlay size={20} />, color: 'text-primary-600', bg: 'bg-primary-50' },
    { label: 'Active Sessions', value: activeSessions, icon: <MonitorPlay size={20} />, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Suspended', value: suspendedUsers, icon: <UserMinus size={20} />, color: 'text-danger-600', bg: 'bg-danger-50' },
    { label: 'Access Alerts', value: pendingRequests, icon: <ShieldAlert size={20} />, color: 'text-warning-600', bg: 'bg-warning-50' }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {kpis.map((kpi, idx) => (
        <Card key={idx} className="border-slate-100/50 shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-4 flex items-center gap-4">
            <div className={cn("p-3 rounded-xl", kpi.bg, kpi.color)}>
              {kpi.icon}
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500 mb-0.5">{kpi.label}</p>
              <h3 className="text-2xl font-bold text-slate-900">{kpi.value}</h3>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
