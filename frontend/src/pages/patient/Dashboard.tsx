import { useState } from 'react';
import { useAppStore } from '../../store';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/Badge';
import { Calendar, FileText, Pill, Activity, User, HeartPulse } from 'lucide-react';
import { Tabs } from '../../components/ui/Tabs';

export function PatientDashboard() {
  const [activeTab, setActiveTab] = useState('Overview');
  const { currentUser, appointments, prescriptions, labReports, timeline, addAppointment } = useAppStore(state => ({
    currentUser: state.currentUser,
    appointments: state.appointments,
    prescriptions: state.prescriptions,
    labReports: state.labReports,
    timeline: state.timeline,
    addAppointment: () => {
      // Mock simple booking
      const newApt = {
        id: `APT-${Math.floor(1000 + Math.random() * 9000)}`,
        patientId: currentUser?.id || '',
        doctorId: 'U-001', // Default Doctor
        date: new Date().toISOString().split('T')[0],
        time: '14:00',
        department: 'Cardiology',
        status: 'Booked',
        type: 'Routine',
        waitingTimeMinutes: 0,
        priorityScore: 30
      };
      useAppStore.setState(s => ({ appointments: [...s.appointments, newApt as any] }));
    }
  }));

  const myAppointments = appointments.filter(a => a.patientId === currentUser?.id);
  const myPrescriptions = prescriptions.filter(p => p.patientId === currentUser?.id);
  const myReports = labReports.filter(r => r.patientId === currentUser?.id);
  const myTimeline = timeline.filter(t => t.patientId === currentUser?.id);

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-20">
      
      {/* Friendly Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 bg-white p-8 rounded-3xl shadow-soft border border-primary-50">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-primary-50 p-2 rounded-xl">
              <HeartPulse className="text-primary-500 h-6 w-6" />
            </div>
            <span className="text-primary-600 font-semibold tracking-wide uppercase text-sm">Your Health Portal</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Good to see you, {currentUser?.name?.split(' ')[0]}!</h1>
          <p className="text-slate-500 mt-2 font-medium max-w-lg">Manage your appointments, view your lab results, and stay on top of your health journey.</p>
        </div>
        <Button onClick={addAppointment} className="gap-2 shadow-soft hover:shadow-soft-md rounded-xl py-6 px-6 shrink-0 text-base" variant="primary">
          <Calendar size={18} /> Book Appointment
        </Button>
      </div>

      <Tabs 
        tabs={['Overview', 'Health Timeline']} 
        activeTab={activeTab} 
        onChange={setActiveTab} 
      />

      {activeTab === 'Overview' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover:shadow-soft-md transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary-800"><Calendar className="text-primary-500" size={20} /> Upcoming Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            {myAppointments.length > 0 ? (
              <div className="space-y-3">
                {myAppointments.map(apt => (
                  <div key={apt.id} className="flex justify-between items-center p-4 bg-white rounded-xl border border-slate-100 shadow-inner-soft hover:border-primary-100 transition-colors">
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">{apt.date} <span className="text-slate-400 font-normal mx-1">•</span> {apt.time}</p>
                      <p className="text-xs text-slate-500 mt-0.5 font-medium">{apt.department}</p>
                    </div>
                    <StatusBadge status={apt.status} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-500 font-medium">No upcoming appointments</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="hover:shadow-soft-md transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-emerald-800"><Pill className="text-emerald-500" size={20} /> Active Prescriptions</CardTitle>
          </CardHeader>
          <CardContent>
            {myPrescriptions.length > 0 ? (
              <div className="space-y-3">
                {myPrescriptions.map(rx => (
                  <div key={rx.id} className="flex justify-between items-center p-4 bg-white rounded-xl border border-slate-100 shadow-inner-soft hover:border-emerald-100 transition-colors">
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">{rx.id}</p>
                      <p className="text-xs text-slate-500 mt-0.5 font-medium">{rx.items.length} medicines prescribed</p>
                    </div>
                    <StatusBadge status={rx.status} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Pill className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-500 font-medium">No active prescriptions</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="hover:shadow-soft-md transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-purple-800"><FileText className="text-purple-500" size={20} /> Lab Reports</CardTitle>
          </CardHeader>
          <CardContent>
             {myReports.length > 0 ? (
              <div className="space-y-3">
                {myReports.map(rep => (
                  <div key={rep.id} className="flex justify-between items-center p-4 bg-white rounded-xl border border-slate-100 shadow-inner-soft hover:border-purple-100 transition-colors">
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">Report {rep.id}</p>
                      <p className="text-xs text-slate-500 mt-0.5 font-medium">{rep.date}</p>
                    </div>
                    <Button size="sm" variant="outline" className="h-8 rounded-lg">View</Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <FileText className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-500 font-medium">No lab reports available</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      )}

      {activeTab === 'Health Timeline' && (
        <Card className="shadow-soft">
          <CardHeader><CardTitle className="flex items-center gap-2"><Activity className="text-primary-500" size={20} /> Patient Journey</CardTitle></CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-primary-200 before:to-transparent">
              {myTimeline.map((event) => (
                <div key={event.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-primary-100 group-[.is-active]:bg-primary-500 text-primary-500 group-[.is-active]:text-white shadow-soft shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors">
                    <Activity size={16} />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-5 rounded-2xl border border-slate-100 bg-white shadow-soft hover:shadow-soft-md transition-shadow">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                      <div className="font-bold text-slate-800 text-base">{event.action}</div>
                      <time className="font-semibold text-xs text-slate-400 bg-slate-50 px-2 py-1 rounded-md">{new Date(event.timestamp).toLocaleString()}</time>
                    </div>
                    <div className="flex justify-between items-center mt-2 pt-3 border-t border-slate-50">
                      <span className="text-sm font-medium text-slate-500 flex items-center gap-1.5"><User size={14} className="text-slate-400" /> {event.department}</span>
                      <StatusBadge status={event.status} />
                    </div>
                  </div>
                </div>
              ))}
              {myTimeline.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-slate-500 font-medium">No events in your timeline yet.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
