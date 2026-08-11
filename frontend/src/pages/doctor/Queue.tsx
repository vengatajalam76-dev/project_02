import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../../components/ui/Table';
import { StatusBadge } from '../../components/ui/Badge';
import { Stethoscope } from 'lucide-react';

export function DoctorQueue() {
  const navigate = useNavigate();
  const { appointments, patients, updateAppointmentStatus } = useAppStore();

  const queue = appointments
    .filter(a => ['Checked-in', 'Waiting'].includes(a.status))
    .sort((a, b) => b.priorityScore - a.priorityScore);

  const handleStartConsultation = (aptId: string) => {
    updateAppointmentStatus(aptId, 'In Consultation');
    navigate(`/doctor/consultation/${aptId}`);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Smart Appointment Queue</h1>
      </div>

      <div className="bento-grid-dashboard mb-6">
        <Card className="bg-primary-50 border-none shadow-none">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="h-12 w-12 bg-white text-primary-600 rounded-xl flex items-center justify-center shadow-soft">
              <Stethoscope size={24} />
            </div>
            <div>
              <p className="text-xs font-semibold text-primary-600 uppercase tracking-wider">Patients Waiting</p>
              <h3 className="text-2xl font-bold text-primary-900">{queue.length}</h3>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-danger-50 border-none shadow-none">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="h-12 w-12 bg-white text-danger-600 rounded-xl flex items-center justify-center shadow-soft">
              <Stethoscope size={24} />
            </div>
            <div>
              <p className="text-xs font-semibold text-danger-600 uppercase tracking-wider">High Priority</p>
              <h3 className="text-2xl font-bold text-danger-900">{queue.filter(a => a.priorityScore > 70).length}</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="col-span-1 lg:col-span-3">
        <CardHeader>
          <CardTitle>Waiting Patients (Prioritized)</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Wait Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {queue.map((apt) => {
                const patient = patients.find(p => p.id === apt.patientId);
                const isHighPriority = apt.priorityScore > 70;
                return (
                  <TableRow key={apt.id} className={isHighPriority ? "bg-red-50/50" : ""}>
                    <TableCell className="font-medium">{patient?.name}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded text-xs font-bold ${isHighPriority ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'}`}>
                        {apt.priorityScore}
                      </span>
                    </TableCell>
                    <TableCell>{apt.type}</TableCell>
                    <TableCell>{apt.waitingTimeMinutes} mins</TableCell>
                    <TableCell><StatusBadge status={apt.status} /></TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" onClick={() => handleStartConsultation(apt.id)} className="gap-2 bg-primary-700">
                        <Stethoscope size={14} /> Start
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
              {queue.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-slate-500">No patients waiting</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <p className="text-xs text-slate-400 text-center">
        * Priority score is a system recommendation for workflow assistance, not a medical diagnosis.
      </p>
    </div>
  );
}
