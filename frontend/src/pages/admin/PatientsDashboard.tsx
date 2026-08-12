import { useState } from 'react';
import { PatientKPIs } from '../../components/admin/patients/PatientKPIs';
import { PatientFlowMonitor } from '../../components/admin/patients/PatientFlowMonitor';
import { PatientFilters } from '../../components/admin/patients/PatientFilters';
import { PatientTable } from '../../components/admin/patients/PatientTable';
import { PatientRegistrationModal } from '../../components/admin/patients/PatientRegistrationModal';
import { PatientEditModal } from '../../components/admin/patients/PatientEditModal';
import { Patient360Drawer } from '../../components/admin/patients/Patient360Drawer';
import { BottleneckDetector } from '../../components/admin/patients/BottleneckDetector';
import { SmartConflictDetector } from '../../components/admin/patients/SmartConflictDetector';
import type { Patient } from '../../types';

export function PatientsDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [selectedDepartment, setSelectedDepartment] = useState('ALL');
  
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isRegistrationModalOpen, setIsRegistrationModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Patient 360° & Care Journey</h1>
          <p className="text-slate-500 mt-1">Manage patients, active workflows, and operational queues.</p>
        </div>
      </div>

      {/* KPI Cards */}
      <PatientKPIs />

      {/* Flow Monitor & Intelligence Dash */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
        <div className="xl:col-span-2">
          <PatientFlowMonitor />
        </div>
        <div className="flex flex-col gap-6">
          <BottleneckDetector />
          <SmartConflictDetector />
        </div>
      </div>

      {/* Main Table Area */}
      <div className="bg-white/50 border border-slate-200/60 rounded-3xl p-6 shadow-sm">
        <PatientFilters 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
          selectedDepartment={selectedDepartment}
          setSelectedDepartment={setSelectedDepartment}
          onAddPatient={() => setIsRegistrationModalOpen(true)}
        />
        
        <PatientTable 
          searchQuery={searchQuery}
          selectedStatus={selectedStatus}
          selectedDepartment={selectedDepartment}
          onPatientClick={(patient) => setSelectedPatient(patient)}
        />
      </div>

      {/* Modals & Drawers */}
      <PatientRegistrationModal 
        isOpen={isRegistrationModalOpen} 
        onClose={() => setIsRegistrationModalOpen(false)} 
      />
      
      <PatientEditModal 
        patient={selectedPatient}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
      />

      <Patient360Drawer 
        patient={selectedPatient} 
        isOpen={!!selectedPatient && !isEditModalOpen} 
        onClose={() => setSelectedPatient(null)} 
        onEdit={() => setIsEditModalOpen(true)}
      />
      
    </div>
  );
}
