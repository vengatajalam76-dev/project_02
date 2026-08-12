import { Users, UserPlus, Clock, Activity, FileText } from 'lucide-react';
import { useAppStore } from '../../../store';

export function PatientKPIs() {
  const patients = useAppStore((state) => state.patients);
  const appointments = useAppStore((state) => state.appointments);
  const labReports = useAppStore((state) => state.labReports);

  const today = new Date().toISOString().split('T')[0];

  const totalPatients = patients.length;
  
  const newPatientsToday = patients.filter(p => 
    p.registrationDate && p.registrationDate.startsWith(today)
  ).length;
  
  const activePatients = patients.filter(p => 
    ['Active', 'In-Patient', 'Emergency'].includes(p.status)
  ).length;

  const appointmentsToday = appointments.filter(a => 
    a.date.startsWith(today)
  ).length;

  const currentlyWaiting = patients.filter(p => 
    p.currentJourneyStage === 'Check-in' || p.currentJourneyStage === 'Waiting'
  ).length;

  const pendingLabReports = labReports.filter(r => 
    r.result === 'Pending' || r.result === ''
  ).length; // Depending on how lab reports are modeled

  const metrics = [
    { label: 'Total Patients', value: totalPatients, icon: Users, color: 'text-primary-600', bg: 'bg-primary-100' },
    { label: 'New Today', value: newPatientsToday, icon: UserPlus, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { label: 'Active Care', value: activePatients, icon: Activity, color: 'text-indigo-600', bg: 'bg-indigo-100' },
    { label: 'Appointments Today', value: appointmentsToday, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-100' },
    { label: 'Currently Waiting', value: currentlyWaiting, icon: Users, color: 'text-warning-600', bg: 'bg-warning-100' },
    { label: 'Pending Labs', value: pendingLabReports, icon: FileText, color: 'text-danger-600', bg: 'bg-danger-100' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {metrics.map((metric) => (
        <div key={metric.label} className="bg-white rounded-2xl p-4 border border-slate-200/60 shadow-sm flex flex-col items-center justify-center text-center hover:border-slate-300 transition-colors">
          <div className={`p-3 rounded-xl ${metric.bg} ${metric.color} mb-3`}>
            <metric.icon size={24} />
          </div>
          <h3 className="text-2xl font-bold text-slate-900">{metric.value}</h3>
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mt-1">{metric.label}</p>
        </div>
      ))}
    </div>
  );
}
