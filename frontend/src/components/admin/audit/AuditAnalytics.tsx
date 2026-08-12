import { useAppStore } from '../../../store';
import { BarChart, Activity, AlertOctagon } from 'lucide-react';

export function AuditAnalytics() {
  const auditLogs = useAppStore(state => state.auditLogs);

  // Derive simple metrics for the charts
  const total = auditLogs.length || 1; // prevent divide by zero
  const failed = auditLogs.filter(l => l.status === 'FAILURE' || l.status === 'DENIED').length;
  const success = auditLogs.filter(l => l.status === 'SUCCESS').length;
  const critical = auditLogs.filter(l => l.riskLevel === 'CRITICAL').length;
  
  const failedPercent = Math.round((failed / total) * 100);
  const successPercent = Math.round((success / total) * 100);
  const criticalPercent = Math.round((critical / total) * 100);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
      <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <BarChart size={18} className="text-primary-600" />
          Analytics & Risk Overview
        </h2>
        <div className="flex gap-2">
          {['Today', '7 Days', '30 Days', 'Custom'].map(range => (
            <button key={range} className="px-3 py-1 text-xs font-semibold rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors">
              {range}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Events Over Time (Simplified) */}
        <div className="flex flex-col">
          <h3 className="text-xs font-bold text-slate-500 uppercase mb-4 flex items-center gap-2"><Activity size={14}/> Event Distribution</h3>
          <div className="flex-1 flex items-end gap-2 h-24">
            {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
              <div key={i} className="flex-1 bg-primary-100 rounded-t-sm relative group">
                <div 
                  className="absolute bottom-0 left-0 right-0 bg-primary-500 rounded-t-sm transition-all group-hover:bg-primary-600" 
                  style={{ height: `${h}%` }}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-2">
            <span>00:00</span>
            <span>12:00</span>
            <span>23:59</span>
          </div>
        </div>

        {/* Risk Distribution */}
        <div className="flex flex-col">
          <h3 className="text-xs font-bold text-slate-500 uppercase mb-4 flex items-center gap-2"><AlertOctagon size={14}/> Risk Breakdown</h3>
          <div className="flex-1 flex flex-col justify-center gap-3">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-emerald-700">Normal / Low Risk</span>
                <span>{100 - criticalPercent}%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: `${100 - criticalPercent}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-rose-700">Critical / High Risk</span>
                <span>{criticalPercent}%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-rose-500" style={{ width: `${criticalPercent}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Success vs Failure */}
        <div className="flex flex-col">
          <h3 className="text-xs font-bold text-slate-500 uppercase mb-4 flex items-center gap-2"><BarChart size={14}/> Action Outcomes</h3>
          <div className="flex-1 flex items-center justify-center gap-6">
            <div className="relative w-24 h-24 rounded-full border-8 border-slate-100 flex items-center justify-center">
              <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                <circle 
                  cx="48" cy="48" r="40" 
                  stroke="currentColor" 
                  strokeWidth="8" 
                  fill="transparent"
                  className="text-primary-500"
                  strokeDasharray={`${(successPercent / 100) * 251} 251`}
                />
              </svg>
              <span className="text-lg font-black text-slate-700">{successPercent}%</span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                <div className="w-3 h-3 rounded-sm bg-primary-500" /> Success
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                <div className="w-3 h-3 rounded-sm bg-slate-200" /> Failed
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
