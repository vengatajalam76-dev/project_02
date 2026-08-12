import type { User, Patient, PatientDocument, PatientConsent, Appointment, Prescription, LabRequest, LabReport, Medicine, Invoice, TimelineEvent, NotificationItem, EmergencyCase, AuditLog, RoleConfig, Shift, UserSession, TemporaryAccess, AccessRequest, SecurityIncident, Anomaly } from '../types';

export const mockShifts: Shift[] = [
  { id: 'S-01', name: 'Morning Shift', startTime: '08:00', endTime: '16:00', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
  { id: 'S-02', name: 'Evening Shift', startTime: '16:00', endTime: '00:00', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
  { id: 'S-03', name: 'Night Shift', startTime: '00:00', endTime: '08:00', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] }
];

export const mockUsers: User[] = [
  { id: 'U-001', employeeId: 'EMP-001', name: 'Dr. Sarah Jenkins', email: 'sarah.j@smartcare.com', phone: '+1 555-0100', role: 'DOCTOR', department: 'Cardiology', designation: 'Senior Cardiologist', status: 'ACTIVE', shiftId: 'S-01', joiningDate: '2021-03-15', lastLogin: new Date().toISOString() },
  { id: 'U-002', employeeId: 'EMP-002', name: 'James Wilson', email: 'james.w@smartcare.com', phone: '+1 555-0101', role: 'ADMIN', department: 'Administration', designation: 'System Administrator', status: 'ACTIVE', shiftId: 'S-01', joiningDate: '2020-01-10', lastLogin: new Date().toISOString() },
  { id: 'U-003', employeeId: 'EMP-003', name: 'Emily Chen', email: 'emily.c@smartcare.com', phone: '+1 555-0102', role: 'NURSE', department: 'ICU', designation: 'Head Nurse', status: 'ACTIVE', shiftId: 'S-02', joiningDate: '2022-06-20', lastLogin: new Date(Date.now() - 3600000).toISOString() },
  { id: 'U-004', employeeId: 'EMP-004', name: 'Michael Brown', email: 'michael.b@smartcare.com', phone: '+1 555-0103', role: 'RECEPTIONIST', department: 'Front Desk', designation: 'Lead Receptionist', status: 'ACTIVE', shiftId: 'S-01', joiningDate: '2023-01-05', lastLogin: new Date(Date.now() - 86400000).toISOString() },
  { id: 'U-005', employeeId: 'EMP-005', name: 'David Lee', email: 'david.l@smartcare.com', phone: '+1 555-0104', role: 'PHARMACIST', department: 'Pharmacy', designation: 'Chief Pharmacist', status: 'ACTIVE', shiftId: 'S-01', joiningDate: '2019-11-12', lastLogin: new Date().toISOString() },
  { id: 'U-006', employeeId: 'EMP-006', name: 'Sophia Taylor', email: 'sophia.t@smartcare.com', phone: '+1 555-0105', role: 'LAB_TECHNICIAN', department: 'Pathology', designation: 'Senior Lab Tech', status: 'ACTIVE', shiftId: 'S-02', joiningDate: '2022-02-28', lastLogin: new Date(Date.now() - 7200000).toISOString() },
  { id: 'U-007', employeeId: 'EMP-007', name: 'John Doe', email: 'john.d@example.com', phone: '+1 555-0106', role: 'PATIENT', status: 'ACTIVE', joiningDate: '2024-01-01' },
];

export const mockRoles: RoleConfig[] = [
  {
    id: 'R-01',
    name: 'ADMIN',
    description: 'Full system access and configuration.',
    basePermissions: [
      { module: 'Users', actions: ['VIEW', 'CREATE', 'EDIT', 'DELETE', 'MANAGE'] },
      { module: 'Settings', actions: ['VIEW', 'MANAGE'] },
      { module: 'Audit Logs', actions: ['VIEW', 'EXPORT'] }
    ]
  },
  {
    id: 'R-02',
    name: 'DOCTOR',
    description: 'Clinical access and patient management.',
    basePermissions: [
      { module: 'Patients', actions: ['VIEW', 'EDIT'] },
      { module: 'Appointments', actions: ['VIEW', 'EDIT'] },
      { module: 'Laboratory', actions: ['VIEW', 'CREATE'] },
      { module: 'Pharmacy', actions: ['VIEW', 'CREATE'] }
    ]
  },
  {
    id: 'R-03',
    name: 'NURSE',
    description: 'Nursing station and patient care management.',
    basePermissions: [
      { module: 'Patients', actions: ['VIEW', 'EDIT'] },
      { module: 'Nursing', actions: ['VIEW', 'CREATE', 'EDIT'] },
      { module: 'Pharmacy', actions: ['VIEW'] }
    ]
  },
  {
    id: 'R-04',
    name: 'RECEPTIONIST',
    description: 'Front desk and appointment management.',
    basePermissions: [
      { module: 'Patients', actions: ['VIEW', 'CREATE', 'EDIT'] },
      { module: 'Appointments', actions: ['VIEW', 'CREATE', 'EDIT', 'DELETE'] },
      { module: 'Billing', actions: ['VIEW', 'CREATE'] }
    ]
  },
  {
    id: 'R-05',
    name: 'PHARMACIST',
    description: 'Pharmacy inventory and prescription dispensing.',
    basePermissions: [
      { module: 'Pharmacy', actions: ['VIEW', 'CREATE', 'EDIT', 'DELETE', 'MANAGE'] },
      { module: 'Patients', actions: ['VIEW'] }
    ]
  },
  {
    id: 'R-06',
    name: 'LAB_TECHNICIAN',
    description: 'Laboratory testing and reports management.',
    basePermissions: [
      { module: 'Laboratory', actions: ['VIEW', 'CREATE', 'EDIT', 'MANAGE'] },
      { module: 'Patients', actions: ['VIEW'] }
    ]
  },
  {
    id: 'R-07',
    name: 'PATIENT',
    description: 'Patient portal access.',
    basePermissions: [
      { module: 'Appointments', actions: ['VIEW', 'CREATE'] },
      { module: 'Billing', actions: ['VIEW'] }
    ]
  }
];

export const mockSessions: UserSession[] = [
  { id: 'SESS-001', userId: 'U-001', device: 'Chrome on Windows', ipAddress: '192.168.1.10', loginTime: new Date(Date.now() - 7200000).toISOString(), lastActivity: new Date().toISOString(), status: 'ACTIVE' },
  { id: 'SESS-002', userId: 'U-002', device: 'Safari on Mac', ipAddress: '192.168.1.15', loginTime: new Date(Date.now() - 3600000).toISOString(), lastActivity: new Date().toISOString(), status: 'ACTIVE' }
];

export const mockTemporaryAccess: TemporaryAccess[] = [];
export const mockAccessRequests: AccessRequest[] = [];

export const mockPatients: Patient[] = [
  {
    id: 'PT-1001',
    name: 'Robert Chen',
    age: 45,
    gender: 'Male',
    phone: '+1 (555) 0123',
    email: 'robert.chen@example.com',
    address: '123 Tech Lane, San Francisco, CA',
    bloodGroup: 'O+',
    lastVisit: '2026-08-01T10:00:00Z',
    nextAppointment: '2026-08-15T14:30:00Z',
    status: 'Active',
    allergies: ['Penicillin'],
    currentMedications: ['Lisinopril 10mg'],
    qrCode: 'qr-pt-1001',
    assignedDoctorId: 'U-001',
    department: 'Cardiology',
    registrationDate: '2025-01-15T09:00:00Z',
    currentJourneyStage: 'Check-in',
    emergencyContact: 'Sarah Chen (+1 555-0199)'
  },
  {
    id: 'PT-1002',
    name: 'Maria Garcia',
    age: 32,
    gender: 'Female',
    phone: '+1 (555) 0124',
    email: 'maria.g@example.com',
    address: '456 Mission St, San Francisco, CA',
    bloodGroup: 'A+',
    lastVisit: '2026-07-20T11:00:00Z',
    status: 'In-Patient',
    allergies: ['None'],
    currentMedications: [],
    qrCode: 'qr-pt-1002',
    assignedDoctorId: 'U-001',
    department: 'General Medicine',
    registrationDate: '2026-07-19T14:00:00Z',
    currentJourneyStage: 'Laboratory',
    emergencyContact: 'Jose Garcia (+1 555-0188)'
  }
];

export const mockDocuments: PatientDocument[] = [
  {
    id: 'DOC-001',
    patientId: 'PT-1001',
    name: 'ECG_Report_Aug_2026.pdf',
    type: 'Laboratory Report',
    uploadDate: '2026-08-01T10:45:00Z',
    uploadedBy: 'Dr. Sarah Jenkins',
    size: '2.4 MB',
    url: '#'
  }
];

export const mockConsents: PatientConsent[] = [
  {
    id: 'CON-001',
    patientId: 'PT-1001',
    type: 'Treatment Consent',
    status: 'Granted',
    grantedDate: '2025-01-15T09:10:00Z',
    updatedDate: '2025-01-15T09:10:00Z',
    updatedBy: 'James Wilson'
  }
];

export const mockAuditLogs: AuditLog[] = [
  {
    id: 'AL-1001',
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    actorId: 'U-001',
    actorName: 'James Wilson',
    actorRole: 'ADMIN',
    action: 'Login',
    module: 'Authentication',
    targetType: 'System',
    targetId: 'SYS',
    status: 'SUCCESS',
    riskLevel: 'LOW',
    riskScore: 5,
    ipAddress: '192.168.1.42',
    device: 'Desktop - Chrome',
    sessionId: 'S-1001',
    eventHash: 'hash-al-1001'
  },
  {
    id: 'AL-1002',
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    actorId: 'U-002',
    actorName: 'Dr. Sarah Smith',
    actorRole: 'DOCTOR',
    action: 'Viewed Patient Record',
    module: 'Patients',
    targetType: 'Patient',
    targetId: 'PT-1024',
    patientId: 'PT-1024',
    status: 'SUCCESS',
    riskLevel: 'LOW',
    riskScore: 2,
    ipAddress: '192.168.1.105',
    device: 'Tablet - Safari',
    sessionId: 'S-1002',
    previousHash: 'hash-al-1001',
    eventHash: 'hash-al-1002'
  },
  {
    id: 'AL-1003',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    actorId: 'U-003',
    actorName: 'Emma Davis',
    actorRole: 'NURSE',
    action: 'Failed Access Attempt',
    module: 'Settings',
    targetType: 'System',
    targetId: 'SYS',
    status: 'DENIED',
    riskLevel: 'MEDIUM',
    riskScore: 45,
    ipAddress: '192.168.1.200',
    device: 'Mobile - iOS App',
    sessionId: 'S-1003',
    previousHash: 'hash-al-1002',
    eventHash: 'hash-al-1003',
    metadata: { reason: 'Insufficient privileges' }
  }
];

export const mockSecurityIncidents: SecurityIncident[] = [
  {
    id: 'INC-2042',
    detectedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    severity: 'HIGH',
    affectedUserId: 'U-003',
    relatedEventIds: ['AL-1003'],
    reason: 'Repeated failed access attempts to restricted modules.',
    status: 'OPEN',
    investigationNotes: []
  }
];

export const mockAnomalies: Anomaly[] = [
  {
    id: 'AN-501',
    detectedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    userId: 'U-002',
    relatedEventIds: ['AL-1002'],
    reason: 'High volume of patient records accessed in short time frame.',
    riskScore: 78,
    status: 'OPEN',
    baselineMetric: '3 records/hour',
    currentMetric: '18 records/hour'
  }
];

export const mockAppointments: Appointment[] = [
  {
    id: 'APT-2001',
    patientId: 'P-1001',
    doctorId: 'U-001',
    date: new Date().toISOString().split('T')[0],
    time: '10:00',
    department: 'Cardiology',
    status: 'Waiting',
    type: 'Routine',
    waitingTimeMinutes: 15,
    priorityScore: 85 // High
  },
  {
    id: 'APT-2002',
    patientId: 'P-1002',
    doctorId: 'U-001',
    date: new Date().toISOString().split('T')[0],
    time: '11:00',
    department: 'Cardiology',
    status: 'Checked-in',
    type: 'Follow-up',
    waitingTimeMinutes: 5,
    priorityScore: 45 // Medium
  }
];

export const mockMedicines: Medicine[] = [
  { id: 'MED-001', name: 'Amoxicillin 500mg', category: 'Antibiotic', batch: 'B-2023-X', expiry: '2025-12-01', stock: 450, minStock: 100, status: 'In Stock' },
  { id: 'MED-002', name: 'Paracetamol 500mg', category: 'Analgesic', batch: 'B-2024-Y', expiry: '2026-06-15', stock: 50, minStock: 200, status: 'Low Stock' },
];

export const mockPrescriptions: Prescription[] = [];
export const mockLabRequests: LabRequest[] = [];
export const mockLabReports: LabReport[] = [];
export const mockInvoices: Invoice[] = [];
export const mockTimelineEvents: TimelineEvent[] = [
  {
    id: 'TL-001',
    patientId: 'P-1001',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    department: 'Reception',
    staffId: 'U-004',
    status: 'Completed',
    action: 'Patient Checked In',
    type: 'Appointments'
  }
];
export const mockNotifications: NotificationItem[] = [
  {
    id: 'NOTIF-001',
    userId: 'U-001',
    category: 'INFORMATION',
    message: 'Welcome to SmartCare Nexus Hackathon Demo!',
    timestamp: new Date().toISOString(),
    isRead: false
  }
];

export const mockEmergencyCases: EmergencyCase[] = [];
