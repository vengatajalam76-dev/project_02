import { useState } from 'react';
import { AlertTriangle, Clock, ArrowRight, X, User } from 'lucide-react';
import { useAppStore } from '../../../store';
import { Badge } from '../../ui/Badge';

export function BottleneckDetector() {
  const patients = useAppStore(state => state.patients);
  const updatePatient = useAppStore(state => state.updatePatient);
  const addNotification = useAppStore(state => state.addNotification);
  const logAudit = useAppStore(state => state.logAudit);
  
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  
  // Find patients stuck in Waiting or Check-in for a long time (mocking logic using lastVisit/registrationDate)
  // For demo, we just highlight anyone in "Waiting" or "Laboratory" as potential bottlenecks
  
  const waitingPatients = patients.filter(p => p.currentJourneyStage === 'Waiting');
  const labPatients = patients.filter(p => p.currentJourneyStage === 'Laboratory');

  if (waitingPatients.length === 0 && labPatients.length === 0) {
    return null; // No bottlenecks detected
  }

  return (
    <div className="bg-white rounded-2xl p-6 border border-warning-200 shadow-sm relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-1 h-full bg-warning-500" />
      
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-warning-50 text-warning-600 rounded-lg">
            <AlertTriangle size={20} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">AI Bottleneck Detection</h3>
            <p className="text-sm text-slate-500">Departments experiencing high wait times</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {waitingPatients.length > 0 && (
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="flex items-center gap-3">
              <Clock size={16} className="text-slate-400" />
              <div>
                <p className="text-sm font-semibold text-slate-900">Reception Waiting Area</p>
                <p className="text-xs text-slate-500">{waitingPatients.length} patients waiting</p>
              </div>
            </div>
            <Badge variant="warning">Action Required</Badge>
          </div>
        )}
        
        {labPatients.length > 0 && (
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="flex items-center gap-3">
              <Clock size={16} className="text-slate-400" />
              <div>
                <p className="text-sm font-semibold text-slate-900">Laboratory Queue</p>
                <p className="text-xs text-slate-500">{labPatients.length} patients processing</p>
              </div>
            </div>
            <Badge variant="warning">High Volume</Badge>
          </div>
        )}
      </div>

      <button 
        onClick={() => setIsDetailsOpen(true)}
        className="w-full mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors"
      >
        Optimize Flow
        <ArrowRight size={16} />
      </button>

      {/* Details Modal */}
      {isDetailsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in zoom-in-95">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-warning-50 p-2 rounded-xl text-warning-600">
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Bottleneck Details</h2>
                  <p className="text-sm text-slate-500">Review and resolve delayed patients.</p>
                </div>
              </div>
              <button onClick={() => setIsDetailsOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <X size={24} />
              </button>
            </div>
            <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
              
              {/* Waiting Patients */}
              {waitingPatients.length > 0 && (
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <Clock size={16} className="text-warning-500" />
                    Reception Waiting Area ({waitingPatients.length})
                  </h4>
                  <div className="space-y-3">
                    {waitingPatients.map(patient => (
                      <div key={patient.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="flex items-center gap-3">
                          <div className="bg-white p-2 rounded-lg border border-slate-200">
                            <User size={16} className="text-slate-400" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-900">{patient.name}</p>
                            <p className="text-xs text-slate-500">{patient.id} • Waiting &gt; 45m</p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            updatePatient(patient.id, { currentJourneyStage: 'Consultation' });
                            logAudit('Moved to Consultation', 'AI Assistant', patient.id);
                            addNotification({
                              userId: 'U-001',
                              category: 'SUCCESS',
                              message: `Moved ${patient.name} to Consultation.`
                            });
                          }}
                          className="px-3 py-1.5 text-xs font-semibold text-primary-700 bg-primary-100 hover:bg-primary-200 rounded-lg transition-colors"
                        >
                          Move to Consultation
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Laboratory Patients */}
              {labPatients.length > 0 && (
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2 mt-6">
                    <Clock size={16} className="text-warning-500" />
                    Laboratory Queue ({labPatients.length})
                  </h4>
                  <div className="space-y-3">
                    {labPatients.map(patient => (
                      <div key={patient.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="flex items-center gap-3">
                          <div className="bg-white p-2 rounded-lg border border-slate-200">
                            <User size={16} className="text-slate-400" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-900">{patient.name}</p>
                            <p className="text-xs text-slate-500">{patient.id} • Lab Pending</p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            updatePatient(patient.id, { currentJourneyStage: 'Pharmacy' });
                            logAudit('Bypassed Lab (Expedited)', 'AI Assistant', patient.id);
                            addNotification({
                              userId: 'U-001',
                              category: 'SUCCESS',
                              message: `Expedited ${patient.name} past Laboratory.`
                            });
                          }}
                          className="px-3 py-1.5 text-xs font-semibold text-primary-700 bg-primary-100 hover:bg-primary-200 rounded-lg transition-colors"
                        >
                          Expedite
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
