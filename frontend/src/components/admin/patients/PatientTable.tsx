import { MoreVertical, User, Activity, CheckCircle2, Clock } from 'lucide-react';
import { useAppStore } from '../../../store';
import { Badge } from '../../ui/Badge';
import { format } from 'date-fns';
import type { Patient, JourneyStage } from '../../../types';

interface PatientTableProps {
  searchQuery: string;
  selectedStatus: string;
  selectedDepartment: string;
  onPatientClick: (patient: Patient) => void;
}

export function PatientTable({
  searchQuery,
  selectedStatus,
  selectedDepartment,
  onPatientClick
}: PatientTableProps) {
  const patients = useAppStore((state) => state.patients);
  const doctors = useAppStore((state) => state.users).filter(u => u.role === 'DOCTOR');

  const filteredPatients = patients.filter((patient) => {
    const matchesSearch = 
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.phone.includes(searchQuery) ||
      (patient.email && patient.email.toLowerCase().includes(searchQuery.toLowerCase()));
      
    const matchesStatus = selectedStatus === 'ALL' || patient.status === selectedStatus;
    const matchesDept = selectedDepartment === 'ALL' || patient.department === selectedDepartment;
    
    return matchesSearch && matchesStatus && matchesDept;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active': return <Badge variant="success">Active</Badge>;
      case 'In-Patient': return <Badge variant="primary">In-Patient</Badge>;
      case 'Emergency': return <Badge variant="danger">Emergency</Badge>;
      case 'Discharged': return <Badge variant="gray">Discharged</Badge>;
      default: return <Badge variant="gray">{status}</Badge>;
    }
  };

  const getStageIcon = (stage: JourneyStage) => {
    switch (stage) {
      case 'Registration': return <User size={14} className="text-slate-400" />;
      case 'Check-in': return <CheckCircle2 size={14} className="text-emerald-500" />;
      case 'Waiting': return <Clock size={14} className="text-warning-500" />;
      case 'Consultation': return <Activity size={14} className="text-primary-500" />;
      case 'Completed': return <CheckCircle2 size={14} className="text-slate-500" />;
      default: return <Activity size={14} className="text-indigo-500" />;
    }
  };

  const getAssignedDoctorName = (doctorId?: string) => {
    if (!doctorId) return 'Unassigned';
    const doc = doctors.find(d => d.id === doctorId);
    return doc ? `Dr. ${doc.name}` : 'Unknown';
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Patient</th>
            <th className="p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">Details</th>
            <th className="p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Care Team</th>
            <th className="p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Journey Stage</th>
            <th className="p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
            <th className="p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {filteredPatients.length === 0 ? (
            <tr>
              <td colSpan={6} className="p-8 text-center text-slate-500">
                No patients found matching your filters.
              </td>
            </tr>
          ) : (
            filteredPatients.map((patient) => (
              <tr 
                key={patient.id} 
                className="hover:bg-slate-50 transition-colors cursor-pointer group"
                onClick={() => onPatientClick(patient)}
              >
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold">
                      {patient.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 group-hover:text-primary-600 transition-colors">
                        {patient.name}
                      </p>
                      <p className="text-xs text-slate-500">{patient.id} • {patient.gender}, {patient.age}y</p>
                    </div>
                  </div>
                </td>
                
                <td className="p-4 hidden md:table-cell">
                  <div className="text-sm">
                    <p className="text-slate-700 font-medium">{patient.phone}</p>
                    <p className="text-xs text-slate-500">
                      Last: {format(new Date(patient.lastVisit), 'MMM d, yyyy')}
                    </p>
                  </div>
                </td>
                
                <td className="p-4 hidden lg:table-cell">
                  <div className="text-sm">
                    <p className="text-slate-900 font-medium">{getAssignedDoctorName(patient.assignedDoctorId)}</p>
                    <p className="text-xs text-slate-500">{patient.department || 'General'}</p>
                  </div>
                </td>
                
                <td className="p-4">
                  <div className="flex items-center gap-1.5 text-sm font-medium text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg w-fit">
                    {getStageIcon(patient.currentJourneyStage)}
                    {patient.currentJourneyStage}
                  </div>
                </td>
                
                <td className="p-4">
                  {getStatusBadge(patient.status)}
                </td>
                
                <td className="p-4 text-right">
                  <button 
                    onClick={(e) => { e.stopPropagation(); onPatientClick(patient); }}
                    className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  >
                    <MoreVertical size={20} />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
