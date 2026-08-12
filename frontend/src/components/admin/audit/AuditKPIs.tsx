import { Shield, AlertTriangle, AlertOctagon, Activity, FileText, Fingerprint } from 'lucide-react';
import { useAppStore } from '../../../store';
import { cn } from '../../../utils/cn';

export function AuditKPIs() {
  const auditLogs = useAppStore(state => state.auditLogs);
  const incidents = useAppStore(state => state.securityIncidents);
  const anomalies = useAppStore(state => state.anomalies);

  // Derived metrics
  const todayStr = new Date().toISOString().split('T')[0];
  const todaysEvents = auditLogs.filter(log => log.timestamp.startsWith(todayStr)).length;
  const failedActions = auditLogs.filter(log => log.status === 'FAILURE' || log.status === 'DENIED').length;
  const criticalEvents = auditLogs.filter(log => log.riskLevel === 'CRITICAL').length;
  const activeIncidents = incidents.filter(inc => inc.status === 'OPEN' || inc.status === 'INVESTIGATING').length;
  const openAnomalies = anomalies.filter(an => an.status === 'OPEN').length;

  const kpis = [
    { label: 'Total Events', value: auditLogs.length.toLocaleString(), icon: FileText, color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' },
    { label: "Today's Events", value: todaysEvents.toLocaleString(), icon: Activity, color: 'text-primary-600', bg: 'bg-primary-50', border: 'border-primary-200' },
    { label: 'Failed Actions', value: failedActions.toLocaleString(), icon: Shield, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
    { label: 'Critical Events', value: criticalEvents.toLocaleString(), icon: AlertTriangle, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-200' },
    { label: 'Active Incidents', value: activeIncidents.toLocaleString(), icon: AlertOctagon, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' },
    { label: 'Anomalies', value: openAnomalies.toLocaleString(), icon: Fingerprint, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-200' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
      {kpis.map((kpi) => (
        <div key={kpi.label} className={cn("bg-white p-3 rounded-xl border transition-all hover:shadow-sm", kpi.border)}>
          <div className="flex items-center gap-3">
            <div className={cn("p-2 rounded-lg", kpi.bg, kpi.color)}>
              <kpi.icon size={18} strokeWidth={2.5} />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest truncate">{kpi.label}</span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-lg font-black text-slate-900 leading-none">{kpi.value}</span>
                <span className="text-[10px] font-bold text-emerald-600 flex items-center">
                  ↑ 12%
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
