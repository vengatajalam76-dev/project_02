import { AlertCircle, CalendarX2, ArrowRight } from 'lucide-react';
import { useAppStore } from '../../../store';

export function SmartConflictDetector() {
  const appointments = useAppStore(state => state.appointments);
  const updateAppointmentStatus = useAppStore(state => state.updateAppointmentStatus);
  const addNotification = useAppStore(state => state.addNotification);
  const logAudit = useAppStore(state => state.logAudit);
  
  // Find appointments that are double booked or doctors with too many appointments today
  // Mock logic: Find any appointment on the same date/time for the same doctor
  
  const today = new Date().toISOString().split('T')[0];
  const todayAppointments = appointments.filter(a => a.date.startsWith(today));
  
  const doctorSchedules: Record<string, string[]> = {};
  const conflicts: any[] = [];
  
  todayAppointments.forEach(apt => {
    if (!doctorSchedules[apt.doctorId]) doctorSchedules[apt.doctorId] = [];
    
    if (doctorSchedules[apt.doctorId].includes(apt.time)) {
      conflicts.push(apt);
    } else {
      doctorSchedules[apt.doctorId].push(apt.time);
    }
  });

  if (conflicts.length === 0) {
    return null; // No conflicts
  }

  return (
    <div className="bg-white rounded-2xl p-6 border border-danger-200 shadow-sm relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-1 h-full bg-danger-500" />
      
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-danger-50 text-danger-600 rounded-lg">
            <AlertCircle size={20} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Schedule Conflicts</h3>
            <p className="text-sm text-slate-500">Overlapping appointments detected</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {conflicts.map(conflict => (
          <div key={conflict.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="flex items-center gap-3">
              <CalendarX2 size={16} className="text-slate-400" />
              <div>
                <p className="text-sm font-semibold text-slate-900">{conflict.time} - Double Booking</p>
                <p className="text-xs text-slate-500">{conflict.department}</p>
              </div>
            </div>
            <button 
              onClick={() => {
                updateAppointmentStatus(conflict.id, 'Cancelled');
                logAudit('Resolved Schedule Conflict', 'AI Assistant', conflict.id);
                addNotification({
                  userId: conflict.doctorId,
                  category: 'INFORMATION',
                  message: `AI Resolved: Cancelled double-booked appointment ${conflict.id}.`
                });
              }}
              className="px-2.5 py-1 text-xs font-semibold text-danger-700 bg-danger-100 hover:bg-danger-200 rounded-lg transition-colors"
            >
              Resolve
            </button>
          </div>
        ))}
      </div>

      <button 
        onClick={() => {
          // Resolve all conflicts at once
          conflicts.forEach(c => updateAppointmentStatus(c.id, 'Cancelled'));
        }}
        className="w-full mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors"
      >
        Resolve All Conflicts
        <ArrowRight size={16} />
      </button>
    </div>
  );
}
