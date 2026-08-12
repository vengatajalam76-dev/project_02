import { useState } from 'react';
import { X, Edit, User, Activity, Clock, FileText, FlaskConical, Pill, Receipt, Shield, Calendar, Heart, ShieldAlert } from 'lucide-react';
import { useAppStore } from '../../../store';
import type { Patient } from '../../../types';
import { Badge } from '../../ui/Badge';
import { format } from 'date-fns';

interface Patient360DrawerProps {
  patient: Patient | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: () => void;
}

type TabType = 'Overview' | 'Appointments' | 'Laboratory' | 'Prescriptions' | 'Billing' | 'Documents' | 'Consents' | 'Audit Trail';

export function Patient360Drawer({ patient, isOpen, onClose, onEdit }: Patient360DrawerProps) {
  const [activeTab, setActiveTab] = useState<TabType>('Overview');
  
  const appointments = useAppStore(state => state.appointments).filter(a => a.patientId === patient?.id);
  const labRequests = useAppStore(state => state.labRequests).filter(r => r.patientId === patient?.id);
  const labReports = useAppStore(state => state.labReports).filter(r => r.patientId === patient?.id);
  const prescriptions = useAppStore(state => state.prescriptions).filter(p => p.patientId === patient?.id);
  const invoices = useAppStore(state => state.invoices).filter(i => i.patientId === patient?.id);
  const documents = useAppStore(state => state.documents).filter(d => d.patientId === patient?.id);
  const consents = useAppStore(state => state.consents).filter(c => c.patientId === patient?.id);
  const timeline = useAppStore(state => state.timeline).filter(t => t.patientId === patient?.id);
  const patientAuditLogs = useAppStore(state => state.auditLogs).filter(l => l.targetId === patient?.id);

  if (!isOpen || !patient) return null;

  const tabs: { id: TabType; label: string; icon: any; count?: number }[] = [
    { id: 'Overview', label: 'Overview', icon: User },
    { id: 'Appointments', label: 'Appointments', icon: Clock, count: appointments.length },
    { id: 'Laboratory', label: 'Laboratory', icon: FlaskConical, count: labRequests.length },
    { id: 'Prescriptions', label: 'Prescriptions', icon: Pill, count: prescriptions.length },
    { id: 'Billing', label: 'Billing', icon: Receipt, count: invoices.length },
    { id: 'Documents', label: 'Documents', icon: FileText, count: documents.length },
    { id: 'Consents', label: 'Consents', icon: Shield, count: consents.length },
    { id: 'Audit Trail', label: 'Audit Trail', icon: ShieldAlert, count: patientAuditLogs.length },
  ];

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-full max-w-4xl bg-slate-50 shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ease-in-out translate-x-0 overflow-hidden">
        
        {/* Header */}
        <div className="bg-white px-6 py-4 border-b border-slate-200 flex items-start justify-between shrink-0">
          <div className="flex gap-4">
            <div className="h-16 w-16 rounded-2xl bg-primary-100 text-primary-700 flex items-center justify-center text-2xl font-bold">
              {patient.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-bold text-slate-900">{patient.name}</h2>
                <Badge variant={patient.status === 'Active' ? 'success' : 'gray'}>{patient.status}</Badge>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500 mt-1">
                <span className="flex items-center gap-1"><User size={14} /> {patient.id}</span>
                <span>•</span>
                <span>{patient.gender}, {patient.age}y</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Heart size={14} className="text-danger-500"/> Blood: {patient.bloodGroup}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onEdit} className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-colors">
              <Edit size={20} />
            </button>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-danger-600 hover:bg-danger-50 rounded-xl transition-colors">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white px-6 border-b border-slate-200 shrink-0 overflow-x-auto hide-scrollbar">
          <div className="flex gap-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 flex items-center gap-2 border-b-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                  activeTab === tab.id 
                    ? 'border-primary-600 text-primary-600' 
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
                {tab.count !== undefined && tab.count > 0 && (
                  <span className={`px-2 py-0.5 rounded-full text-xs ${activeTab === tab.id ? 'bg-primary-100 text-primary-700' : 'bg-slate-100 text-slate-600'}`}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'Overview' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2">
                    <User size={18} className="text-primary-600" />
                    Patient Details
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-slate-500 text-sm">Phone</span>
                      <span className="text-slate-900 text-sm font-medium">{patient.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 text-sm">Email</span>
                      <span className="text-slate-900 text-sm font-medium">{patient.email || '-'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 text-sm">Address</span>
                      <span className="text-slate-900 text-sm font-medium text-right max-w-[200px] truncate" title={patient.address}>{patient.address || '-'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 text-sm">Emergency</span>
                      <span className="text-slate-900 text-sm font-medium">{patient.emergencyContact || '-'}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2">
                    <Activity size={18} className="text-emerald-600" />
                    Clinical Summary
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-slate-500 text-sm">Allergies</span>
                      <span className="text-danger-600 text-sm font-medium text-right">{patient.allergies.length > 0 ? patient.allergies.join(', ') : 'None Reported'}</span>
                    </div>
                    <div className="flex justify-between items-start">
                      <span className="text-slate-500 text-sm">Current Meds</span>
                      <div className="flex flex-col items-end gap-1">
                        {patient.currentMedications.length > 0 ? (
                          patient.currentMedications.map(med => <span key={med} className="text-slate-900 text-sm font-medium">{med}</span>)
                        ) : (
                          <span className="text-slate-900 text-sm font-medium">None</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Calendar size={18} className="text-primary-600" />
                  Recent Activity
                </h3>
                <div className="space-y-4">
                  {timeline.length === 0 ? (
                    <p className="text-sm text-slate-500">No recent activity recorded.</p>
                  ) : (
                    timeline.slice(0, 5).map(event => (
                      <div key={event.id} className="flex gap-4">
                        <div className="w-24 shrink-0 text-xs text-slate-500 pt-1">
                          {format(new Date(event.timestamp), 'MMM d, h:mm a')}
                        </div>
                        <div className="flex-1 pb-4 border-b border-slate-100">
                          <p className="text-sm font-medium text-slate-900">{event.action}</p>
                          <p className="text-xs text-slate-500 mt-1">{event.type} • Dept: {event.department}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>
          )}

          {activeTab === 'Appointments' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
              {appointments.length === 0 ? (
                <div className="text-center py-12 text-slate-500 bg-white rounded-2xl border border-slate-200">No appointments found.</div>
              ) : (
                appointments.map(apt => (
                  <div key={apt.id} className="bg-white p-4 rounded-2xl border border-slate-200 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-slate-900">{format(new Date(apt.date), 'MMM d, yyyy')} at {apt.time}</h4>
                      <p className="text-sm text-slate-500">{apt.type} • {apt.department}</p>
                    </div>
                    <Badge variant={apt.status === 'Completed' ? 'success' : apt.status === 'Cancelled' ? 'danger' : 'primary'}>
                      {apt.status}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'Laboratory' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
              {labRequests.length === 0 ? (
                <div className="text-center py-12 text-slate-500 bg-white rounded-2xl border border-slate-200">No laboratory records found.</div>
              ) : (
                labRequests.map(req => {
                  const report = labReports.find(r => r.requestId === req.id);
                  return (
                    <div key={req.id} className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-slate-900">{req.testType}</h4>
                          <p className="text-sm text-slate-500">Requested: {format(new Date(req.date), 'MMM d, yyyy')}</p>
                        </div>
                        <Badge variant={req.status === 'Completed' ? 'success' : 'warning'}>{req.status}</Badge>
                      </div>
                      {report && (
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 mt-2">
                          <p className="text-sm font-medium text-slate-900">Result: {report.result}</p>
                          <p className="text-xs text-slate-500">Ref: {report.referenceRange}</p>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {activeTab === 'Prescriptions' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
              {prescriptions.length === 0 ? (
                <div className="text-center py-12 text-slate-500 bg-white rounded-2xl border border-slate-200">No prescriptions found.</div>
              ) : (
                prescriptions.map(rx => (
                  <div key={rx.id} className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-slate-900">{rx.id}</h4>
                        <p className="text-sm text-slate-500">Issued: {format(new Date(rx.date), 'MMM d, yyyy')}</p>
                      </div>
                      <Badge variant={rx.status === 'Dispensed' ? 'success' : 'warning'}>{rx.status}</Badge>
                    </div>
                    <div className="divide-y divide-slate-100 border-t border-slate-100 pt-2">
                      {rx.items.map((item, idx) => (
                        <div key={idx} className="py-2 flex justify-between text-sm">
                          <span className="font-medium text-slate-700">{item.name}</span>
                          <span className="text-slate-500">{item.dosage} • {item.frequency}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'Billing' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
              {invoices.length === 0 ? (
                <div className="text-center py-12 text-slate-500 bg-white rounded-2xl border border-slate-200">No billing records found.</div>
              ) : (
                invoices.map(inv => (
                  <div key={inv.id} className="bg-white p-4 rounded-2xl border border-slate-200 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-slate-900">{inv.id}</h4>
                      <p className="text-sm text-slate-500">{format(new Date(inv.date), 'MMM d, yyyy')}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-slate-900">${inv.total.toFixed(2)}</span>
                      <Badge variant={inv.status === 'Paid' ? 'success' : 'warning'}>{inv.status}</Badge>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'Documents' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
              {documents.length === 0 ? (
                <div className="text-center py-12 text-slate-500 bg-white rounded-2xl border border-slate-200">No documents uploaded.</div>
              ) : (
                documents.map(doc => (
                  <div key={doc.id} className="bg-white p-4 rounded-2xl border border-slate-200 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary-50 p-2 rounded-lg text-primary-600">
                        <FileText size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">{doc.name}</h4>
                        <p className="text-xs text-slate-500">{doc.type} • {doc.size} • Uploaded {format(new Date(doc.uploadDate), 'MMM d, yyyy')}</p>
                      </div>
                    </div>
                    <button className="text-sm text-primary-600 hover:text-primary-700 font-semibold">View</button>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'Consents' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
              {consents.length === 0 ? (
                <div className="text-center py-12 text-slate-500 bg-white rounded-2xl border border-slate-200">No consent records found.</div>
              ) : (
                consents.map(consent => (
                  <div key={consent.id} className="bg-white p-4 rounded-2xl border border-slate-200 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-slate-900">{consent.type}</h4>
                      <p className="text-sm text-slate-500">Updated: {format(new Date(consent.updatedDate), 'MMM d, yyyy')} by {consent.updatedBy}</p>
                    </div>
                    <Badge variant={consent.status === 'Granted' ? 'success' : consent.status === 'Revoked' ? 'danger' : 'warning'}>
                      {consent.status}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'Audit Trail' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
              <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl overflow-hidden text-white">
                <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
                  <ShieldAlert className="text-rose-500" size={24} />
                  <h3 className="font-bold text-lg">Secure Audit Trail</h3>
                </div>
                
                <div className="space-y-3">
                  {patientAuditLogs.length === 0 ? (
                    <div className="text-center py-8 text-slate-500">No security events recorded.</div>
                  ) : (
                    patientAuditLogs.map(log => (
                      <div key={log.id} className="flex gap-4 p-3 rounded-xl bg-slate-800/50 border border-slate-700">
                        <div className="text-xs font-mono text-slate-400 pt-1 shrink-0 w-24">
                          {format(new Date(log.timestamp), 'MMM d, HH:mm')}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-200">
                            <span className="text-primary-400">{log.action}</span>
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-slate-400">{log.actorName}</span>
                            <span className="text-[10px] text-slate-500 uppercase px-1.5 py-0.5 bg-slate-800 rounded">{log.actorRole}</span>
                          </div>
                        </div>
                        <div className="shrink-0">
                          <span className={`px-2 py-1 text-[10px] font-bold rounded-md uppercase ${
                            log.status === 'SUCCESS' ? 'bg-emerald-900/50 text-emerald-400' : 
                            log.status === 'DENIED' ? 'bg-amber-900/50 text-amber-400' : 
                            'bg-rose-900/50 text-rose-400'
                          }`}>
                            {log.status}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
