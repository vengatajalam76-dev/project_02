import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { cn } from '../../utils/cn';

interface DepartmentStats {
  name: string;
  efficiency: number; // percentage 0-100
  status: 'Normal' | 'Moderate' | 'Bottleneck';
}

interface DepartmentPerformanceProps {
  departments: DepartmentStats[];
}

export function DepartmentPerformance({ departments }: DepartmentPerformanceProps) {
  const getStatusColor = (status: DepartmentStats['status']) => {
    switch(status) {
      case 'Bottleneck': return 'bg-danger-500';
      case 'Moderate': return 'bg-warning-500';
      default: return 'bg-success-500';
    }
  };

  const getStatusBgColor = (status: DepartmentStats['status']) => {
    switch(status) {
      case 'Bottleneck': return 'bg-danger-100';
      case 'Moderate': return 'bg-warning-100';
      default: return 'bg-success-100';
    }
  };

  return (
    <Card className="col-span-1">
      <CardHeader className="pb-3 border-b border-slate-100">
        <CardTitle>Department Performance</CardTitle>
      </CardHeader>
      <CardContent className="p-5 space-y-5">
        {departments.map((dept) => (
          <div key={dept.name} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-slate-700">{dept.name}</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-800">{dept.efficiency}%</span>
                <div className={cn("h-2 w-2 rounded-full", getStatusColor(dept.status))} />
              </div>
            </div>
            <div className={cn("h-2 w-full rounded-full overflow-hidden", getStatusBgColor(dept.status))}>
              <div 
                className={cn("h-full transition-all duration-1000 ease-out", getStatusColor(dept.status))} 
                style={{ width: `${dept.efficiency}%` }} 
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
