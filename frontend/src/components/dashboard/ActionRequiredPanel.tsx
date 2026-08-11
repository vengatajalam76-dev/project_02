import { AlertCircle, CheckCircle2, Info, ShieldAlert } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { cn } from '../../utils/cn';

export type AlertSeverity = 'HIGH PRIORITY' | 'ACTION REQUIRED' | 'INFORMATION' | 'SUCCESS';

export interface DashboardAlert {
  id: string;
  severity: AlertSeverity;
  title: string;
  description: string;
  timestamp: string;
  link?: string;
  onClick?: () => void;
}

interface ActionRequiredPanelProps {
  alerts: DashboardAlert[];
}

export function ActionRequiredPanel({ alerts }: ActionRequiredPanelProps) {
  const getSeverityStyles = (severity: AlertSeverity) => {
    switch (severity) {
      case 'HIGH PRIORITY':
        return 'bg-danger-50 text-danger-700 border-danger-200';
      case 'ACTION REQUIRED':
        return 'bg-warning-50 text-warning-700 border-warning-200';
      case 'SUCCESS':
        return 'bg-success-50 text-success-700 border-success-200';
      default:
        return 'bg-blue-50 text-blue-700 border-blue-200';
    }
  };

  const getSeverityIcon = (severity: AlertSeverity) => {
    switch (severity) {
      case 'HIGH PRIORITY':
        return <ShieldAlert className="h-5 w-5 mt-0.5 shrink-0 text-danger-600" />;
      case 'ACTION REQUIRED':
        return <AlertCircle className="h-5 w-5 mt-0.5 shrink-0 text-warning-600" />;
      case 'SUCCESS':
        return <CheckCircle2 className="h-5 w-5 mt-0.5 shrink-0 text-success-600" />;
      default:
        return <Info className="h-5 w-5 mt-0.5 shrink-0 text-blue-600" />;
    }
  };

  return (
    <Card className="col-span-1 h-full max-h-[500px] flex flex-col">
      <CardHeader className="pb-3 border-b border-slate-100">
        <CardTitle>Action Required</CardTitle>
      </CardHeader>
      <CardContent className="p-4 space-y-3 overflow-y-auto flex-1 custom-scrollbar">
        {alerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center text-slate-400 p-6 space-y-2">
            <CheckCircle2 size={32} className="text-slate-300" />
            <p>No pending actions required.</p>
          </div>
        ) : (
          alerts.map((alert) => (
            <div 
              key={alert.id} 
              onClick={alert.onClick}
              className={cn(
                "p-3 rounded-xl border flex items-start gap-3 transition-colors hover:shadow-sm cursor-pointer",
                getSeverityStyles(alert.severity)
              )}
            >
              {getSeverityIcon(alert.severity)}
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-sm">{alert.title}</p>
                  <span className="text-[10px] uppercase font-bold opacity-70 tracking-wide shrink-0">
                    {alert.severity}
                  </span>
                </div>
                <p className="text-xs mt-1 opacity-80">{alert.description}</p>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-[10px] opacity-60">
                    {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                  <button className="text-xs font-bold hover:underline opacity-90">View Action &rarr;</button>
                </div>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
