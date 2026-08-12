import { useState } from 'react';
import { Activity, Users, FlaskConical, Pill, Receipt, CheckCircle2, X, User as UserIcon, ArrowRight } from 'lucide-react';
import { useAppStore } from '../../../store';
import { cn } from '../../../utils/cn';
import type { JourneyStage } from '../../../types';

export function PatientFlowMonitor() {
  const patients = useAppStore((state) => state.patients);
  const addNotification = useAppStore(state => state.addNotification);
  const logAudit = useAppStore(state => state.logAudit);
  const updatePatient = useAppStore(state => state.updatePatient);

  const [selectedStage, setSelectedStage] = useState<any>(null);

  const getCount = (stages: JourneyStage[]) => 
    patients.filter(p => stages.includes(p.currentJourneyStage)).length;

  const getPatientsInStage = (stages: JourneyStage[]) => 
    patients.filter(p => stages.includes(p.currentJourneyStage));

  const flowStages = [
    { label: 'Waiting', stages: ['Registration', 'Check-in', 'Waiting'] as JourneyStage[], count: getCount(['Registration', 'Check-in', 'Waiting']), icon: Users, color: 'text-warning-600', bg: 'bg-warning-50', border: 'border-warning-200' },
    { label: 'Consultation', stages: ['Consultation'] as JourneyStage[], count: getCount(['Consultation']), icon: Activity, color: 'text-primary-600', bg: 'bg-primary-50', border: 'border-primary-200' },
    { label: 'Laboratory', stages: ['Laboratory'] as JourneyStage[], count: getCount(['Laboratory']), icon: FlaskConical, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-200' },
    { label: 'Pharmacy', stages: ['Pharmacy'] as JourneyStage[], count: getCount(['Pharmacy']), icon: Pill, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' },
    { label: 'Billing', stages: ['Billing'] as JourneyStage[], count: getCount(['Billing']), icon: Receipt, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
    { label: 'Completed', stages: ['Completed'] as JourneyStage[], count: getCount(['Completed']), icon: CheckCircle2, color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm mb-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-900">Active Patient Flow</h3>
        <span className="text-sm text-slate-500 font-medium">Live Operational View</span>
      </div>
      
      <div className="relative">
        {/* Connecting Line */}
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-100 -translate-y-1/2 hidden md:block" />
        
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 relative">
          {flowStages.map((stage, index) => (
            <div key={stage.label} className="relative group">
              <div 
                onClick={() => setSelectedStage(stage)}
                className={cn(
                  "flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all bg-white relative z-10 cursor-pointer",
                  stage.border,
                  "hover:shadow-md hover:-translate-y-1"
                )}
              >
                <div className={cn("p-2 rounded-lg mb-2", stage.bg, stage.color)}>
                  <stage.icon size={20} />
                </div>
                <span className="text-2xl font-bold text-slate-900 mb-1">{stage.count}</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider text-center">{stage.label}</span>
              </div>
              
              {/* Arrow Indicator for Desktop */}
              {index < flowStages.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 -translate-y-1/2 text-slate-300 z-20">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Stage Details Modal */}
      {selectedStage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in zoom-in-95">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={cn("p-2 rounded-xl", selectedStage.bg, selectedStage.color)}>
                  <selectedStage.icon size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{selectedStage.label} Queue</h2>
                  <p className="text-sm text-slate-500">{selectedStage.count} patients currently in this stage.</p>
                </div>
              </div>
              <button onClick={() => setSelectedStage(null)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 max-h-[60vh] overflow-y-auto space-y-3">
              {getPatientsInStage(selectedStage.stages).length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  No patients currently in {selectedStage.label}.
                </div>
              ) : (
                getPatientsInStage(selectedStage.stages).map(patient => (
                  <div key={patient.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="bg-white p-2 rounded-lg border border-slate-200">
                        <UserIcon size={20} className="text-slate-400" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{patient.name}</p>
                        <p className="text-xs text-slate-500">{patient.id} • {patient.department}</p>
                      </div>
                    </div>
                    {selectedStage.label !== 'Completed' && (
                      <button
                        onClick={() => {
                          // Simple mock logic to advance to next stage
                          const currentIndex = flowStages.findIndex(s => s.label === selectedStage.label);
                          if (currentIndex < flowStages.length - 1) {
                            const nextStage = flowStages[currentIndex + 1].stages[0]; // e.g. from 'Waiting' to 'Consultation'
                            updatePatient(patient.id, { currentJourneyStage: nextStage });
                            logAudit(`Advanced to ${nextStage}`, 'AI Assistant', patient.id);
                            addNotification({
                              userId: 'U-001',
                              category: 'SUCCESS',
                              message: `Advanced ${patient.name} to ${nextStage}.`
                            });
                          }
                          setSelectedStage(null);
                        }}
                        className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors group"
                        title="Advance Patient"
                      >
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
