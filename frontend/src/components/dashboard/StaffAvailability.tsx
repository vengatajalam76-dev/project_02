import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { cn } from '../../utils/cn';
import { User, UserCheck, UserMinus, ShieldAlert } from 'lucide-react';

export function StaffAvailability() {
  const staff = [
    { id: 1, name: 'Dr. Sarah Jenkins', role: 'Cardiology', status: 'Available' },
    { id: 2, name: 'Dr. Mike Ross', role: 'Neurology', status: 'In Surgery' },
    { id: 3, name: 'Nurse Emily', role: 'ICU Ward', status: 'Available' },
    { id: 4, name: 'Dr. John Doe', role: 'General', status: 'On Leave' },
    { id: 5, name: 'Tech Michael', role: 'Laboratory', status: 'Busy' },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Available': return <UserCheck size={14} className="text-success-600" />;
      case 'In Surgery': return <ShieldAlert size={14} className="text-danger-600" />;
      case 'Busy': return <User size={14} className="text-warning-600" />;
      default: return <UserMinus size={14} className="text-slate-400" />;
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'Available': return 'bg-success-100 text-success-700';
      case 'In Surgery': return 'bg-danger-100 text-danger-700';
      case 'Busy': return 'bg-warning-100 text-warning-700';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <Card className="col-span-1 flex flex-col h-full max-h-[500px]">
      <CardHeader className="pb-3 border-b border-slate-100">
        <CardTitle>Staff on Duty</CardTitle>
      </CardHeader>
      <CardContent className="p-0 overflow-y-auto flex-1 custom-scrollbar">
        <div className="divide-y divide-slate-100">
          {staff.map((member) => (
            <div key={member.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold">
                  {member.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{member.name}</p>
                  <p className="text-xs text-slate-500">{member.role}</p>
                </div>
              </div>
              <div className={cn("flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold", getStatusBg(member.status))}>
                {getStatusIcon(member.status)}
                {member.status}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
