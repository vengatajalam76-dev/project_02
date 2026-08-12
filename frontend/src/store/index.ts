import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import { auditService } from '../services/auditService';
import type { User, Patient, PatientDocument, PatientConsent, Appointment, Prescription, LabRequest, LabReport, Medicine, Invoice, TimelineEvent, NotificationItem, EmergencyCase, AuditLog, RoleConfig, Shift, UserSession, TemporaryAccess, AccessRequest, Permission, SecurityIncident, Anomaly } from '../types';
import { mockUsers, mockPatients, mockDocuments, mockConsents, mockAppointments, mockMedicines, mockPrescriptions, mockLabRequests, mockLabReports, mockInvoices, mockTimelineEvents, mockNotifications, mockAuditLogs, mockEmergencyCases, mockRoles, mockShifts, mockSessions, mockTemporaryAccess, mockAccessRequests, mockSecurityIncidents, mockAnomalies } from '../data/mockData';

interface AppState {
  // Auth & UI State
  currentUser: User | null;
  sidebarCollapsed: boolean;
  
  // Data State
  users: User[];
  patients: Patient[];
  documents: PatientDocument[];
  consents: PatientConsent[];
  appointments: Appointment[];
  prescriptions: Prescription[];
  labRequests: LabRequest[];
  labReports: LabReport[];
  medicines: Medicine[];
  invoices: Invoice[];
  timeline: TimelineEvent[];
  notifications: NotificationItem[];
  auditLogs: AuditLog[];
  securityIncidents: SecurityIncident[];
  anomalies: Anomaly[];
  emergencyCases: EmergencyCase[];
  roles: RoleConfig[];
  shifts: Shift[];
  sessions: UserSession[];
  temporaryPermissions: TemporaryAccess[];
  accessRequests: AccessRequest[];

  // Actions - Users & Access
  createUser: (user: Omit<User, 'id'>) => void;
  updateUser: (id: string, updates: Partial<User>) => void;
  suspendUser: (id: string) => void;
  updateUserRole: (id: string, newRole: User['role']) => void;
  revokeSession: (sessionId: string) => void;
  updateRolePermissions: (roleId: string, permissions: RoleConfig['basePermissions']) => void;
  grantTemporaryAccess: (userId: string, permission: Permission, reason: string, durationHours: number) => void;

  // Actions - Auth & UI
  login: (userId: string) => void;
  logout: () => void;
  toggleSidebar: () => void;

  // Actions - Workflows
  addPatient: (patient: Omit<Patient, 'id'>) => void;
  updatePatient: (id: string, updates: Partial<Patient>) => void;
  addDocument: (document: Omit<PatientDocument, 'id'>) => void;
  updateConsent: (id: string, updates: Partial<PatientConsent>) => void;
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
  logAudit: (action: string, module: string, targetId: string, metadata?: Record<string, any>) => void;
  markNotificationRead: (id: string) => void;

  // Security Operations
  createIncident: (incident: Omit<SecurityIncident, 'id' | 'detectedAt'>) => void;
  updateIncidentStatus: (id: string, status: SecurityIncident['status'], investigatorId?: string) => void;
  addIncidentNote: (id: string, note: string, authorId: string) => void;
  resolveAnomaly: (id: string, status: Anomaly['status']) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial State
      currentUser: null,
      sidebarCollapsed: false,
      
      users: mockUsers,
      patients: mockPatients,
      documents: mockDocuments,
      consents: mockConsents,
      appointments: mockAppointments,
      prescriptions: mockPrescriptions,
      labRequests: mockLabRequests,
      labReports: mockLabReports,
      medicines: mockMedicines,
      invoices: mockInvoices,
      timeline: mockTimelineEvents,
      notifications: mockNotifications,
      auditLogs: mockAuditLogs,
      securityIncidents: mockSecurityIncidents,
      anomalies: mockAnomalies,
      emergencyCases: mockEmergencyCases,
      roles: mockRoles,
      shifts: mockShifts,
      sessions: mockSessions,
      temporaryPermissions: mockTemporaryAccess,
      accessRequests: mockAccessRequests,

      // Users & Access Actions
      addPatient: (patient) => {
        const id = `PT-${Math.floor(1000 + Math.random() * 9000)}`;
        const newPatient: Patient = { ...patient, id, qrCode: `qr-${id.toLowerCase()}` };
        set((state) => ({ patients: [...state.patients, newPatient] }));
        get().logAudit('Registered Patient', 'Patients', id);
        get().addNotification({
          userId: 'U-002', // Typically to Receptionist/Admin
          category: 'SUCCESS',
          message: `New patient ${patient.name} registered successfully.`,
        });
      },

      updatePatient: (id, updates) => {
        set((state) => ({
          patients: state.patients.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          ),
        }));
        get().logAudit('Updated Patient Profile', 'Patients', id);
      },

      addDocument: (document) => {
        const id = `DOC-${Math.floor(100 + Math.random() * 900)}`;
        const newDoc: PatientDocument = { ...document, id };
        set((state) => ({ documents: [...state.documents, newDoc] }));
        get().logAudit('Uploaded Document', 'Patients', document.patientId);
      },

      updateConsent: (id, updates) => {
        set((state) => ({
          consents: state.consents.map((c) =>
            c.id === id ? { ...c, ...updates, updatedDate: new Date().toISOString() } : c
          ),
        }));
        get().logAudit('Updated Consent', 'Patients', id);
      },
      updateUser: (id, updates) => {
        set((state) => ({
          users: state.users.map(u => u.id === id ? { ...u, ...updates } : u)
        }));
        get().logAudit('Updated User Profile', 'Users', id);
      },
      createUser: (user) => {
        const id = `U-${Math.floor(100 + Math.random() * 900)}`;
        const newUser: User = { ...user, id, status: 'ACTIVE', joiningDate: new Date().toISOString() };
        set((state) => ({ users: [...state.users, newUser] }));
        get().logAudit('Created User', 'Users', id);
        get().addNotification({
          userId: 'U-002', // Admin
          category: 'SUCCESS',
          message: `User ${newUser.name} created successfully.`,
        });
      },
      suspendUser: (id) => {
        set((state) => ({
          users: state.users.map(u => u.id === id ? { ...u, status: 'SUSPENDED' } : u),
          sessions: state.sessions.map(s => s.userId === id ? { ...s, status: 'REVOKED' } : s)
        }));
        get().logAudit('Suspended User', 'Users', id);
        get().addNotification({
          userId: 'U-002',
          category: 'URGENT',
          message: `User account suspended and active sessions revoked.`,
        });
      },
      updateUserRole: (id, newRole) => {
        set((state) => ({
          users: state.users.map(u => u.id === id ? { ...u, role: newRole } : u)
        }));
        get().logAudit(`Changed Role to ${newRole}`, 'Users', id);
      },
      revokeSession: (sessionId) => {
        set((state) => ({
          sessions: state.sessions.map(s => s.id === sessionId ? { ...s, status: 'REVOKED' } : s)
        }));
        get().logAudit('Revoked Session', 'Sessions', sessionId);
      },
      updateRolePermissions: (roleId, permissions) => {
        set((state) => ({
          roles: state.roles.map(r => r.id === roleId ? { ...r, basePermissions: permissions } : r)
        }));
        get().logAudit('Updated Role Permissions', 'RBAC', roleId);
      },
      grantTemporaryAccess: (userId, permission, reason, durationHours) => {
        const id = `TEMP-${Math.floor(1000 + Math.random() * 9000)}`;
        const startDate = new Date();
        const endDate = new Date(startDate.getTime() + durationHours * 3600000);
        
        const tempAccess: TemporaryAccess = {
          id, userId, permission, reason,
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
          status: 'ACTIVE'
        };
        
        set((state) => ({ temporaryPermissions: [...state.temporaryPermissions, tempAccess] }));
        get().logAudit(`Granted Temporary Access: ${permission.module}`, 'RBAC', userId);
        get().addNotification({
          userId: userId,
          category: 'INFORMATION',
          message: `You have been granted temporary access to ${permission.module} for ${durationHours} hours.`,
        });
      },

      // Auth
      login: (userId) => {
        const user = get().users.find((u) => u.id === userId);
        if (user) set({ currentUser: user });
      },
      logout: () => set({ currentUser: null }),
      toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),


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

      logAudit: (action, module, targetId, metadata) => {
        const state = get();
        const currentUser = state.currentUser;
        if (!currentUser) return;

        const targetType = module.includes('Patient') ? 'Patient' : 'System';
        
        // Use auditService to calculate risk
        const { riskScore, riskLevel } = auditService.calculateRiskScore(action, module, targetType, 'SUCCESS');

        // Check for anomalies
        const anomaly = auditService.detectAnomalies(currentUser.id, action, module, state.auditLogs);
        if (anomaly) {
          set((s) => ({ anomalies: [anomaly, ...s.anomalies] }));
          
          // Auto-generate security incident if score is high
          if (anomaly.riskScore >= 80) {
            get().createIncident({
              severity: 'HIGH',
              affectedUserId: currentUser.id,
              relatedEventIds: anomaly.relatedEventIds,
              reason: `Auto-escalated from Anomaly: ${anomaly.reason}`,
              status: 'OPEN',
              investigationNotes: []
            });
          }
        }

        const newLog: AuditLog = {
          id: `AL-${Math.floor(1000 + Math.random() * 9000)}`,
          timestamp: new Date().toISOString(),
          actorId: currentUser.id,
          actorName: currentUser.name,
          actorRole: currentUser.role,
          action,
          module,
          targetType,
          targetId,
          status: 'SUCCESS',
          riskLevel,
          riskScore,
          ipAddress: '192.168.1.100', // Mocked IP for frontend
          device: navigator.userAgent.substring(0, 50),
          sessionId: 'S-' + currentUser.id,
          eventHash: auditService.generateHash ? auditService.generateHash(action + targetId + Date.now()) : 'tmp-hash-' + Date.now(),
          metadata
        };

        set((s) => ({
          auditLogs: [newLog, ...s.auditLogs]
        }));
      },
      
      createIncident: (incident) => {
        set((state) => ({
          securityIncidents: [
            {
              ...incident,
              id: `INC-${Math.floor(1000 + Math.random() * 9000)}`,
              detectedAt: new Date().toISOString()
            },
            ...state.securityIncidents
          ]
        }));
      },

      updateIncidentStatus: (id, status, investigatorId) => {
        set((state) => ({
          securityIncidents: state.securityIncidents.map(inc => 
            inc.id === id ? { 
              ...inc, 
              status, 
              assignedInvestigatorId: investigatorId || inc.assignedInvestigatorId 
            } : inc
          )
        }));
      },

      addIncidentNote: (id, note, authorId) => {
        set((state) => ({
          securityIncidents: state.securityIncidents.map(inc =>
            inc.id === id ? {
              ...inc,
              investigationNotes: [
                ...inc.investigationNotes,
                { timestamp: new Date().toISOString(), authorId, note }
              ]
            } : inc
          )
        }));
      },

      resolveAnomaly: (id, status) => {
        set((state) => ({
          anomalies: state.anomalies.map(ano =>
            ano.id === id ? { ...ano, status } : ano
          )
        }));
      }
    }),
    {
      name: 'smartcare-storage',
      version: 3, // Bumping version to load missing data and types
    }
  )
);
