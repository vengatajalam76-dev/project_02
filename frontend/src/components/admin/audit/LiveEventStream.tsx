import { useAppStore } from '../../../store';
import { format } from 'date-fns';
import { Activity, Shield, ShieldAlert, Zap, AlertTriangle } from 'lucide-react';
import { cn } from '../../../utils/cn';

export function LiveEventStream() {
  const auditLogs = useAppStore(state => state.auditLogs);
  
  // Only show the 3 most recent logs in the live ticker
  const recentLogs = auditLogs.slice(0, 3);

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'CRITICAL': return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'HIGH': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'MEDIUM': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'LOW': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'CRITICAL': return <ShieldAlert size={14} />;
      case 'HIGH': return <AlertTriangle size={14} />;
      case 'MEDIUM': return <Zap size={14} />;
      case 'LOW': return <Shield size={14} />;
      default: return <Activity size={14} />;
    }
  };

  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl overflow-hidden relative">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </div>
          <h3 className="text-lg font-bold text-white">Live Event Stream</h3>
        </div>
        <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2 py-1 rounded">
          Listening...
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {recentLogs.map((log) => (
          <div 
            key={log.id} 
            className="flex flex-col gap-3 p-4 rounded-xl bg-slate-800/50 border border-slate-700 hover:bg-slate-800 transition-colors group animate-in slide-in-from-right-4 duration-500"
          >
            <div className="flex items-center justify-between">
              <div className="text-xs font-mono text-slate-400">
                {format(new Date(log.timestamp), 'HH:mm:ss')}
              </div>
              <div className={cn(
                "flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-bold",
                getRiskColor(log.riskLevel)
              )}>
                {getRiskIcon(log.riskLevel)}
                {log.riskLevel}
              </div>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-slate-200 truncate">{log.actorName || 'System'}</span>
                {log.actorRole && <span className="text-[10px] text-slate-500 uppercase bg-slate-800 px-1.5 py-0.5 rounded">{log.actorRole}</span>}
              </div>
              <p className="text-sm text-slate-300 leading-snug">
                <span className="text-primary-400 font-medium">{log.action}</span>
                {log.targetType !== 'System' && (
                  <span className="text-slate-500 block mt-0.5 text-xs truncate">on {log.targetType}: {log.targetId}</span>
                )}
              </p>
            </div>
          </div>
        ))}
        {recentLogs.length === 0 && (
          <div className="col-span-3 text-center py-8 text-slate-500 text-sm">
            No recent activity detected.
          </div>
        )}
      </div>
    </div>
  );
}
