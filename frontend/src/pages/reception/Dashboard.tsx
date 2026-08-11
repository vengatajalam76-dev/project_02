import { useAppStore } from '../../store';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../../components/ui/Table';
import { StatusBadge } from '../../components/ui/Badge';
import { CheckCircle, Calendar } from 'lucide-react';

export function ReceptionDashboard() {
  const { appointments, updateAppointmentStatus, patients } = useAppStore();

  const handleCheckIn = (id: string) => {
    updateAppointmentStatus(id, 'Checked-in');
  };

  const todaysAppointments = appointments.filter(a => a.date === new Date().toISOString().split('T')[0] || true); // Showing all for demo

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Reception Dashboard</h1>
      </div>

      <div className="bento-grid-dashboard mb-6">
        <Card className="bg-primary-50 border-none shadow-none">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="h-12 w-12 bg-white text-primary-600 rounded-xl flex items-center justify-center shadow-soft">
              <Calendar size={24} />
            </div>
            <div>
              <p className="text-xs font-semibold text-primary-600 uppercase tracking-wider">Today's Total</p>
              <h3 className="text-2xl font-bold text-primary-900">{todaysAppointments.length}</h3>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-warning-50 border-none shadow-none">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="h-12 w-12 bg-white text-warning-600 rounded-xl flex items-center justify-center shadow-soft">
              <CheckCircle size={24} />
            </div>
            <div>
              <p className="text-xs font-semibold text-warning-600 uppercase tracking-wider">To Check In</p>
              <h3 className="text-2xl font-bold text-warning-900">{todaysAppointments.filter(a => a.status === 'Booked' || a.status === 'Confirmed').length}</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="col-span-1 lg:col-span-3">
        <CardHeader>
          <CardTitle>Today's Appointments Queue</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Time</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {todaysAppointments.map((apt) => {
                const patient = patients.find(p => p.id === apt.patientId);
                return (
                  <TableRow key={apt.id}>
                    <TableCell className="font-medium">{apt.time}</TableCell>
                    <TableCell>{patient?.name || apt.patientId}</TableCell>
                    <TableCell>Dr. Sarah Jenkins</TableCell>
                    <TableCell><StatusBadge status={apt.status} /></TableCell>
                    <TableCell className="text-right">
                      {(apt.status === 'Booked' || apt.status === 'Confirmed') ? (
                        <Button size="sm" onClick={() => handleCheckIn(apt.id)} className="gap-2">
                          <CheckCircle size={14} /> Check In
                        </Button>
                      ) : (
                        <span className="text-xs text-slate-400">No action</span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
              {todaysAppointments.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-slate-500">No appointments today</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
