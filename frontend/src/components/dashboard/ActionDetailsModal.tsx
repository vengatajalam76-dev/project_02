import { X, Info, ShieldAlert, AlertCircle, CheckCircle2 } from 'lucide-react';
import type { DashboardAlert } from './ActionRequiredPanel';
import { cn } from '../../utils/cn';

interface ActionDetailsModalProps {
  alert: DashboardAlert | null;
  onClose: () => void;
}

export function ActionDetailsModal({ alert, onClose }: ActionDetailsModalProps) {
  if (!alert) return null;

  const getSeverityStyles = (severity: string) => {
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

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'HIGH PRIORITY':
        return <ShieldAlert className="h-6 w-6 text-danger-600" />;
      case 'ACTION REQUIRED':
        return <AlertCircle className="h-6 w-6 text-warning-600" />;
      case 'SUCCESS':
        return <CheckCircle2 className="h-6 w-6 text-success-600" />;
      default:
        return <Info className="h-6 w-6 text-blue-600" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className={cn("p-2 rounded-lg border", getSeverityStyles(alert.severity))}>
              {getSeverityIcon(alert.severity)}
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Action Details</h2>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{alert.title}</h3>
            <p className="text-slate-600">{alert.description}</p>
          </div>
          
          <div className="bg-slate-50 rounded-xl p-4 space-y-3 border border-slate-100">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-slate-500">Severity</span>
              <span className={cn("text-xs font-bold px-2 py-1 rounded border", getSeverityStyles(alert.severity))}>
                {alert.severity}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-slate-500">Time Reported</span>
              <span className="text-sm font-medium text-slate-900">
                {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-slate-500">Department</span>
              <span className="text-sm font-medium text-slate-900">
                {alert.title.includes('Laboratory') ? 'Laboratory' : 
                 alert.title.includes('Pharmacy') ? 'Pharmacy' : 
                 alert.title.includes('Emergency') ? 'Emergency Response' : 'General Operations'}
              </span>
            </div>
          </div>

          {alert.severity === 'SUCCESS' ? (
            <div className="bg-success-50 text-success-700 p-4 rounded-xl border border-success-100 text-sm font-medium">
              Everything is operating smoothly. No further action is required at this time.
            </div>
          ) : (
            <div className="flex gap-3 pt-2">
              <button 
                onClick={onClose}
                className="flex-1 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg font-semibold hover:bg-slate-200 transition-colors"
              >
                Acknowledge
              </button>
              <button 
                onClick={onClose}
                className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-sm shadow-primary-600/20"
              >
                Go to Department
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
