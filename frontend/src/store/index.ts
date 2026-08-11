import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import type { User, Patient, Appointment, Prescription, LabRequest, LabReport, Medicine, Invoice, TimelineEvent, NotificationItem, EmergencyCase, AuditLog } from '../types';
import { mockUsers, mockPatients, mockAppointments, mockMedicines, mockPrescriptions, mockLabRequests, mockLabReports, mockInvoices, mockTimelineEvents, mockNotifications, mockAuditLogs, mockEmergencyCases } from '../data/mockData';

interface AppState {
  // Auth & UI State
  currentUser: User | null;
  sidebarCollapsed: boolean;
  
  // Data State
  users: User[];
  patients: Patient[];
  appointments: Appointment[];
  prescriptions: Prescription[];
  labRequests: LabRequest[];
  labReports: LabReport[];
  medicines: Medicine[];
  invoices: Invoice[];
  timeline: TimelineEvent[];
  notifications: NotificationItem[];
  auditLogs: AuditLog[];
  emergencyCases: EmergencyCase[];

  // Actions - Auth & UI
  login: (userId: string) => void;
  logout: () => void;
  toggleSidebar: () => void;

  // Actions - Workflows
  addPatient: (patient: Omit<Patient, 'id'>) => void;
  updateAppointmentStatus: (id: string, status: Appointment['status']) => void;
  createPrescription: (prescription: Omit<Prescription, 'id'>) => void;
  updatePrescriptionStatus: (id: string, status: Prescription['status']) => void;
  createLabRequest: (request: Omit<LabRequest, 'id'>) => void;
  updateLabRequestStatus: (id: string, status: LabRequest['status']) => void;
  createLabReport: (report: Omit<LabReport, 'id'>) => void;
  generateInvoice: (invoice: Omit<Invoice, 'id'>) => void;
  startEmergencyMode: (patientId?: string) => void;
  updateEmergencyStatus: (caseId: string, department: keyof EmergencyCase['departments'], status: EmergencyCase['departments'][keyof EmergencyCase['departments']]) => void;
  restockMedicine: (id: string, amount: number) => void;

  // Utilities
  addTimelineEvent: (event: Omit<TimelineEvent, 'id' | 'timestamp'>) => void;
  addNotification: (notification: Omit<NotificationItem, 'id' | 'timestamp' | 'isRead'>) => void;
  logAudit: (action: string, module: string, targetId: string) => void;
  markNotificationRead: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial State
      currentUser: null,
      sidebarCollapsed: false,
      
      users: mockUsers,
      patients: mockPatients,
      appointments: mockAppointments,
      prescriptions: mockPrescriptions,
      labRequests: mockLabRequests,
      labReports: mockLabReports,
      medicines: mockMedicines,
      invoices: mockInvoices,
      timeline: mockTimelineEvents,
      notifications: mockNotifications,
      auditLogs: mockAuditLogs,
      emergencyCases: mockEmergencyCases,

      // Auth
      login: (userId) => {
        const user = get().users.find((u) => u.id === userId);
        if (user) set({ currentUser: user });
      },
      logout: () => set({ currentUser: null }),
      toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

      // Add Patient
      addPatient: (patient) => {
        const newPatient: Patient = { ...patient, id: `P-${Math.floor(1000 + Math.random() * 9000)}` };
        set((state) => ({ patients: [...state.patients, newPatient] }));
        get().logAudit('Created Patient', 'Reception', newPatient.id);
      },

      // Appointments
      updateAppointmentStatus: (id, status) => {
        set((state) => ({
          appointments: state.appointments.map(a => a.id === id ? { ...a, status } : a)
        }));
        const apt = get().appointments.find(a => a.id === id);
        if (apt) {
          get().addTimelineEvent({
            patientId: apt.patientId,
            department: apt.department,
            staffId: get().currentUser?.id || 'SYSTEM',
            status: status,
            action: `Appointment ${status}`,
            type: 'Appointments',
            referenceId: apt.id
          });
        }
      },

      // Prescriptions
      createPrescription: (prescription) => {
        const id = `RX-${Math.floor(1000 + Math.random() * 9000)}`;
        const newPrescription = { ...prescription, id };
        set((state) => ({ prescriptions: [...state.prescriptions, newPrescription] }));
        
        get().addTimelineEvent({
          patientId: prescription.patientId,
          department: 'Doctor',
          staffId: prescription.doctorId,
          status: 'Created',
          action: 'Prescription Created',
          type: 'Pharmacy',
          referenceId: id
        });

        get().addNotification({
          userId: 'U-005', // Default Pharmacist for demo
          category: 'ACTION REQUIRED',
          message: `New prescription ${id} requires processing.`,
          link: '/pharmacy/prescriptions'
        });
        
        get().logAudit('Created Prescription', 'Doctor', id);
      },

      updatePrescriptionStatus: (id, status) => {
        set((state) => ({
          prescriptions: state.prescriptions.map(p => p.id === id ? { ...p, status } : p)
        }));
        
        const rx = get().prescriptions.find(p => p.id === id);
        if (rx && status === 'Dispensed') {
          get().addTimelineEvent({
            patientId: rx.patientId,
            department: 'Pharmacy',
            staffId: get().currentUser?.id || 'SYSTEM',
            status: 'Completed',
            action: 'Medicine Dispensed',
            type: 'Pharmacy',
            referenceId: rx.id
          });
        }
      },

      // Labs
      createLabRequest: (request) => {
        const id = `LAB-${Math.floor(1000 + Math.random() * 9000)}`;
        const newRequest = { ...request, id };
        set((state) => ({ labRequests: [...state.labRequests, newRequest] }));
        
        get().addTimelineEvent({
          patientId: request.patientId,
          department: 'Doctor',
          staffId: request.doctorId,
          status: 'Requested',
          action: `Lab Test Requested: ${request.testType}`,
          type: 'Lab',
          referenceId: id
        });

        get().addNotification({
          userId: 'U-006', // Default Lab Tech
          category: 'ACTION REQUIRED',
          message: `New lab request ${id} received.`,
          link: '/lab/requests'
        });
      },

      updateLabRequestStatus: (id, status) => {
        set((state) => ({
          labRequests: state.labRequests.map(r => r.id === id ? { ...r, status } : r)
        }));
      },

      createLabReport: (report) => {
        const id = `REP-${Math.floor(1000 + Math.random() * 9000)}`;
        const newReport = { ...report, id };
        set((state) => ({ labReports: [...state.labReports, newReport] }));
        get().updateLabRequestStatus(report.requestId, 'Completed');
        
        const req = get().labRequests.find(r => r.id === report.requestId);
        if (req) {
          get().addTimelineEvent({
            patientId: report.patientId,
            department: 'Laboratory',
            staffId: report.technicianId,
            status: 'Completed',
            action: 'Lab Report Finalized',
            type: 'Lab',
            referenceId: id
          });
          
          get().addNotification({
            userId: req.doctorId,
            category: 'INFORMATION',
            message: `Lab report for request ${req.id} is ready for review.`,
            link: '/doctor/lab-requests'
          });
        }
      },

      // Billing
      generateInvoice: (invoice) => {
        const id = `INV-${Math.floor(1000 + Math.random() * 9000)}`;
        const newInvoice = { ...invoice, id };
        set((state) => ({ invoices: [...state.invoices, newInvoice] }));
        
        get().addTimelineEvent({
          patientId: invoice.patientId,
          department: 'Billing',
          staffId: get().currentUser?.id || 'SYSTEM',
          status: invoice.status,
          action: `Invoice Generated (Total: $${invoice.total})`,
          type: 'Billing',
          referenceId: id
        });
      },

      // Emergency
      startEmergencyMode: (patientId) => {
        const id = `EMR-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
        const newCase: EmergencyCase = {
          id,
          patientId,
          timestamp: new Date().toISOString(),
          status: 'Active',
          departments: {
            Doctor: 'Assigned',
            Nurse: 'Assigned',
            Laboratory: 'Assigned',
            Pharmacy: 'Assigned',
            Reception: 'Assigned'
          }
        };
        set((state) => ({ emergencyCases: [...state.emergencyCases, newCase] }));
        
        // Notify all roles
        ['U-001', 'U-003', 'U-004', 'U-005', 'U-006'].forEach(userId => {
          get().addNotification({
            userId,
            category: 'URGENT',
            message: `EMERGENCY PROTOCOL ACTIVATED: Case ${id}`,
            link: '/dashboard' // Link to respective dash which should show emergency banner
          });
        });
      },

      updateEmergencyStatus: (caseId, department, status) => {
        set((state) => ({
          emergencyCases: state.emergencyCases.map(c => {
            if (c.id === caseId) {
              return {
                ...c,
                departments: { ...c.departments, [department]: status }
              };
            }
            return c;
          })
        }));
      },

      restockMedicine: (id, amount) => {
        set((state) => ({
          medicines: state.medicines.map(m => {
            if (m.id === id) {
              const newStock = m.stock + amount;
              return { 
                ...m, 
                stock: newStock,
                status: newStock > m.minStock ? 'In Stock' : m.status
              };
            }
            return m;
          })
        }));
      },

      // Utilities
      addTimelineEvent: (event) => {
        const newEvent: TimelineEvent = {
          ...event,
          id: uuidv4(),
          timestamp: new Date().toISOString()
        };
        set((state) => ({ timeline: [newEvent, ...state.timeline] }));
      },

      addNotification: (notification) => {
        const newNotif: NotificationItem = {
          ...notification,
          id: uuidv4(),
          timestamp: new Date().toISOString(),
          isRead: false
        };
        set((state) => ({ notifications: [newNotif, ...state.notifications] }));
      },

      markNotificationRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map(n => n.id === id ? { ...n, isRead: true } : n)
        }));
      },

      logAudit: (action, module, targetId) => {
        const user = get().currentUser;
        if (!user) return;
        
        const log: AuditLog = {
          id: uuidv4(),
          timestamp: new Date().toISOString(),
          userId: user.id,
          role: user.role,
          action,
          module,
          targetId,
          status: 'Success'
        };
        set((state) => ({ auditLogs: [log, ...state.auditLogs] }));
      }
    }),
    {
      name: 'smartcare-storage',
    }
  )
);
