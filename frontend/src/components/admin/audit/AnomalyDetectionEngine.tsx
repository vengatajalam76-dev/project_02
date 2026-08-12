import { useAppStore } from '../../../store';
import { Fingerprint, AlertOctagon, TrendingUp, TrendingDown, ArrowRight } from 'lucide-react';
import { cn } from '../../../utils/cn';
import { format } from 'date-fns';

export function AnomalyDetectionEngine() {
  const anomalies = useAppStore(state => state.anomalies);
  const resolveAnomaly = useAppStore(state => state.resolveAnomaly);

  if (anomalies.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-sm">
        <div className="mx-auto w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 text-slate-400 border border-slate-100">
          <Fingerprint size={32} />
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-1">Behavioral Fingerprint Secure</h3>
        <p className="text-sm text-slate-500 max-w-sm mx-auto">No behavioral anomalies or unusual patterns detected in the current activity stream.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {anomalies.map(anomaly => (
        <div 
          key={anomaly.id} 
          className={cn(
            "bg-white rounded-2xl border-2 p-6 shadow-sm transition-all",
            anomaly.status === 'OPEN' ? 'border-indigo-200' : 'border-slate-200 opacity-75'
          )}
        >
          <div className="flex flex-col gap-3 mb-4 border-b border-slate-100 pb-4">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <div className={cn(
                  "p-2 rounded-xl text-white shrink-0 mt-0.5",
                  anomaly.status === 'OPEN' ? 'bg-indigo-600 shadow-sm shadow-indigo-200' : 'bg-slate-400'
                )}>
                  <Fingerprint size={20} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex flex-wrap items-center gap-1.5 leading-tight">
                    Behavior Deviation Detected
                    {anomaly.status === 'OPEN' && <span className="flex h-2 w-2 relative shrink-0"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span></span>}
                  </h3>
                  <p className="text-xs font-mono text-slate-500 mt-1">{anomaly.id} • {format(new Date(anomaly.detectedAt), 'MMM d, HH:mm')}</p>
                </div>
              </div>
            </div>
            <div>
              {anomaly.status === 'OPEN' && (
                <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 font-bold text-[10px] rounded border border-indigo-200 uppercase tracking-widest inline-block">
                  Active Anomaly
                </span>
              )}
              {anomaly.status !== 'OPEN' && (
                <span className="px-2.5 py-1 bg-slate-100 text-slate-500 font-bold text-[10px] rounded border border-slate-200 uppercase tracking-widest inline-block">
                  {anomaly.status}
                </span>
              )}
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 mb-6">
            <p className="text-sm text-slate-700 font-medium">{anomaly.reason}</p>
          </div>

          <div className="flex flex-col gap-4 mb-6">
            <div className="bg-white border border-slate-100 p-3 rounded-lg flex items-center justify-between shadow-sm">
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <AlertOctagon size={14} className="text-slate-400" /> Risk Score
              </p>
              <div className="flex items-baseline gap-1">
                <span className={cn(
                  "text-2xl font-black",
                  anomaly.riskScore > 80 ? 'text-rose-600' : anomaly.riskScore > 50 ? 'text-orange-600' : 'text-amber-600'
                )}>{anomaly.riskScore}</span>
                <span className="text-xs font-bold text-slate-400">/ 100</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {anomaly.baselineMetric && (
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                    <TrendingDown size={12} /> Baseline
                  </p>
                  <p className="text-sm font-bold text-slate-700 truncate" title={anomaly.baselineMetric}>{anomaly.baselineMetric}</p>
                </div>
              )}

              {anomaly.currentMetric && (
                <div className="bg-indigo-50/50 p-3 rounded-lg border border-indigo-100">
                  <p className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                    <TrendingUp size={12} /> Current
                  </p>
                  <p className="text-sm font-bold text-indigo-700 truncate" title={anomaly.currentMetric}>{anomaly.currentMetric}</p>
                </div>
              )}
            </div>
          </div>

          {anomaly.status === 'OPEN' && (
            <div className="flex items-center gap-3 pt-6 border-t border-slate-100">
              <button 
                onClick={() => resolveAnomaly(anomaly.id, 'DISMISSED')}
                className="px-4 py-2 text-sm font-semibold text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
              >
                Dismiss as Normal
              </button>
              <button 
                onClick={() => resolveAnomaly(anomaly.id, 'RESOLVED')}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl transition-colors shadow-sm shadow-indigo-200"
              >
                Investigate Further
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
