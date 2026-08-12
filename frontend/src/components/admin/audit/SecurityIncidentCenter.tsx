import { useAppStore } from '../../../store';
import { ShieldAlert, Users, Clock, ArrowRight } from 'lucide-react';
import { cn } from '../../../utils/cn';
import { format } from 'date-fns';

export function SecurityIncidentCenter() {
  const incidents = useAppStore(state => state.securityIncidents);
  const updateIncidentStatus = useAppStore(state => state.updateIncidentStatus);

  if (incidents.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-sm">
        <div className="mx-auto w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 text-slate-400 border border-slate-100">
          <ShieldAlert size={32} />
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-1">No Active Incidents</h3>
        <p className="text-sm text-slate-500 max-w-sm mx-auto">SmartCare Nexus security posture is currently stable with zero active investigations.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {incidents.map(incident => (
        <div key={incident.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-2 h-10 rounded-full",
                incident.severity === 'CRITICAL' ? 'bg-rose-500' :
                incident.severity === 'HIGH' ? 'bg-orange-500' :
                incident.severity === 'MEDIUM' ? 'bg-amber-500' : 'bg-emerald-500'
              )} />
              <div>
                <h3 className="text-sm font-bold text-slate-900">Incident {incident.id}</h3>
                <p className="text-xs text-slate-500 font-mono">{format(new Date(incident.detectedAt), 'MMM d, yyyy HH:mm')}</p>
              </div>
            </div>
            <span className={cn(
              "px-2.5 py-1 text-[10px] font-black rounded-md uppercase tracking-wider",
              incident.status === 'OPEN' ? 'bg-red-100 text-red-700' :
              incident.status === 'INVESTIGATING' ? 'bg-amber-100 text-amber-700' :
              'bg-slate-100 text-slate-600'
            )}>
              {incident.status}
            </span>
          </div>

          <p className="text-sm text-slate-700 font-medium line-clamp-2 mb-4 flex-1">
            {incident.reason}
          </p>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <Users size={14} />
                {incident.affectedUserId ? incident.affectedUserId : 'System'}
              </div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <Clock size={14} />
                {incident.investigationNotes.length} notes
              </div>
            </div>
            
            <button 
              onClick={() => {
                if (incident.status === 'OPEN') {
                  updateIncidentStatus(incident.id, 'INVESTIGATING', 'U-001');
                }
              }}
              className="text-primary-600 hover:text-primary-700 text-sm font-bold flex items-center gap-1"
            >
              Investigate <ArrowRight size={16} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
