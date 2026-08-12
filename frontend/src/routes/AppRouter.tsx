import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { AppLayout } from '../layouts/AppLayout';
import { Login } from '../pages/auth/Login';
import { Unauthorized } from '../pages/auth/Unauthorized';
import { PatientDashboard } from '../pages/patient/Dashboard';
import { ReceptionDashboard } from '../pages/reception/Dashboard';
import { DoctorQueue } from '../pages/doctor/Queue';
import { DoctorConsultation } from '../pages/doctor/Consultation';
import { LabDashboard } from '../pages/lab/Dashboard';
import { PharmacyDashboard } from '../pages/pharmacy/Dashboard';
import { AdminDashboard } from '../pages/admin/Dashboard';
import { NurseDashboard } from '../pages/nurse/Dashboard';
import { ComingSoon } from '../pages/ComingSoon';
import { UsersDashboard } from '../pages/admin/UsersDashboard';
import { PatientsDashboard } from '../pages/admin/PatientsDashboard';
import { AuditDashboard } from '../pages/admin/AuditDashboard';
import { SettingsDashboard } from '../pages/admin/SettingsDashboard';

export function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />
      
      {/* Protected Routes wrapped in AppLayout */}
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* ADMIN */}
        <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
          <Route path="admin">
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="users" element={<UsersDashboard />} />
            <Route path="patients" element={<PatientsDashboard />} />
            <Route path="audit-logs" element={<AuditDashboard />} />
            <Route path="settings" element={<SettingsDashboard />} />
          </Route>
        </Route>

        {/* DOCTOR */}
        <Route element={<ProtectedRoute allowedRoles={['DOCTOR']} />}>
          <Route path="/doctor/dashboard" element={<Navigate to="/doctor/queue" replace />} />
          <Route path="/doctor/queue" element={<DoctorQueue />} />
          <Route path="/doctor/consultation/:aptId" element={<DoctorConsultation />} />
        </Route>

        {/* NURSE */}
        <Route element={<ProtectedRoute allowedRoles={['NURSE']} />}>
          <Route path="/nurse/dashboard" element={<NurseDashboard />} />
        </Route>

        {/* RECEPTIONIST */}
        <Route element={<ProtectedRoute allowedRoles={['RECEPTIONIST']} />}>
          <Route path="/reception/dashboard" element={<ReceptionDashboard />} />
        </Route>

        {/* PHARMACIST */}
        <Route element={<ProtectedRoute allowedRoles={['PHARMACIST']} />}>
          <Route path="/pharmacy/dashboard" element={<PharmacyDashboard />} />
        </Route>

        {/* LAB TECHNICIAN */}
        <Route element={<ProtectedRoute allowedRoles={['LAB_TECHNICIAN']} />}>
          <Route path="/lab/dashboard" element={<LabDashboard />} />
        </Route>

        {/* PATIENT */}
        <Route element={<ProtectedRoute allowedRoles={['PATIENT']} />}>
          <Route path="/patient/dashboard" element={<PatientDashboard />} />
        </Route>

        {/* Catch-all for authenticated users inside AppLayout */}
        <Route element={<ProtectedRoute />}>
          <Route path="*" element={<ComingSoon />} />
        </Route>

      </Route>
      
      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
