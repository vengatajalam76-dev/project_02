export type Role = 'ADMIN' | 'DOCTOR' | 'NURSE' | 'RECEPTIONIST' | 'PHARMACIST' | 'LAB_TECHNICIAN' | 'PATIENT';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  department?: string;
  designation?: string;
  employeeId?: string;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  shiftId?: string;
  joiningDate?: string;
  lastLogin?: string;
  phone?: string;
  avatarUrl?: string;
}

export interface Shift {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  days: string[];
}

export type PermissionType = 'VIEW' | 'CREATE' | 'EDIT' | 'DELETE' | 'APPROVE' | 'EXPORT' | 'MANAGE';
export type AppModule = 'Command Center' | 'Users' | 'Patients' | 'Appointments' | 'Doctors' | 'Nursing' | 'Laboratory' | 'Pharmacy' | 'Billing' | 'Notifications' | 'Audit Logs' | 'Settings' | 'Emergency Workflow';

export interface Permission {
  module: AppModule;
  actions: PermissionType[];
}

export interface RoleConfig {
  id: string;
  name: Role | string;
  description: string;
  basePermissions: Permission[];
}

export interface TemporaryAccess {
  id: string;
  userId: string;
  permission: Permission;
  reason: string;
  startDate: string;
  endDate: string;
  status: 'ACTIVE' | 'EXPIRED' | 'REVOKED';
}

export interface AccessRequest {
  id: string;
  userId: string;
  requestedPermission: Permission;
  reason: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  timestamp: string;
}

export interface UserSession {
  id: string;
  userId: string;
  device: string;
  ipAddress: string;
  loginTime: string;
  lastActivity: string;
  status: 'ACTIVE' | 'REVOKED' | 'EXPIRED';
}

export interface PatientDocument {
  id: string;
  patientId: string;
  name: string;
  type: 'Laboratory Report' | 'Prescription' | 'Invoice' | 'Medical Record' | 'Consent Form' | 'Other';
  uploadDate: string;
  uploadedBy: string;
  size: string;
  url: string;
}

export interface PatientConsent {
  id: string;
  patientId: string;
  type: 'Information Sharing' | 'Communication Preferences' | 'Treatment Consent' | 'Data Processing';
  status: 'Granted' | 'Revoked' | 'Pending';
  grantedDate: string;
  updatedDate: string;
  updatedBy: string;
}

export type JourneyStage = 'Registration' | 'Appointment' | 'Waiting' | 'Check-in' | 'Consultation' | 'Laboratory' | 'Pharmacy' | 'Billing' | 'Completed';

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  email?: string;
  address?: string;
  bloodGroup: string;
  lastVisit: string;
  nextAppointment?: string;
  status: 'Active' | 'Discharged' | 'In-Patient' | 'Emergency';
  allergies: string[];
  currentMedications: string[];
  qrCode: string;
  assignedDoctorId?: string;
  department?: string;
  registrationDate: string;
  currentJourneyStage: JourneyStage;
  emergencyContact?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string; // ISO String
  time: string; // HH:mm
  department: string;
  status: 'Booked' | 'Confirmed' | 'Checked-in' | 'Waiting' | 'In Consultation' | 'Completed' | 'Cancelled';
  type: 'Routine' | 'Follow-up' | 'Emergency';
  waitingTimeMinutes: number;
  priorityScore: number;
}

export interface PrescriptionItem {
  medicineId: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}

export interface Prescription {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  items: PrescriptionItem[];
  status: 'Pending' | 'Processing' | 'Ready' | 'Dispensed';
}

export interface LabRequest {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  testType: string;
  priority: 'Routine' | 'Urgent';
  status: 'Pending' | 'Sample Collected' | 'Processing' | 'Completed' | 'Reviewed';
  clinicalNotes: string;
}

export interface LabReport {
  id: string;
  requestId: string;
  patientId: string;
  technicianId: string;
  date: string;
  result: string;
  referenceRange: string;
  remarks: string;
}

export interface Medicine {
  id: string;
  name: string;
  category: string;
  batch: string;
  expiry: string;
  stock: number;
  minStock: number;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock' | 'Expired';
}

export interface InvoiceItem {
  id: string;
  description: string;
  amount: number;
}

export interface Invoice {
  id: string;
  patientId: string;
  date: string;
  items: InvoiceItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  status: 'Pending' | 'Partially Paid' | 'Paid';
}

export interface TimelineEvent {
  id: string;
  patientId: string;
  timestamp: string;
  department: string;
  staffId: string;
  status: string;
  action: string;
  referenceId?: string;
  type: 'Clinical' | 'Appointments' | 'Lab' | 'Pharmacy' | 'Billing' | 'Nursing';
}

export interface NotificationItem {
  id: string;
  userId: string;
  category: 'URGENT' | 'ACTION REQUIRED' | 'INFORMATION' | 'SUCCESS';
  message: string;
  timestamp: string;
  isRead: boolean;
  link?: string;
}

export interface EmergencyCase {
  id: string;
  patientId?: string;
  timestamp: string;
  status: 'Active' | 'Resolved';
  departments: {
    Doctor: 'Assigned' | 'Acknowledged' | 'Processing' | 'Completed';
    Nurse: 'Assigned' | 'Acknowledged' | 'Processing' | 'Completed';
    Laboratory: 'Assigned' | 'Acknowledged' | 'Processing' | 'Completed';
    Pharmacy: 'Assigned' | 'Acknowledged' | 'Processing' | 'Completed';
    Reception: 'Assigned' | 'Acknowledged' | 'Processing' | 'Completed';
  };
}

export interface Vitals {
  id: string;
  patientId: string;
  nurseId: string;
  timestamp: string;
  bloodPressure: string;
  temperature: string;
  heartRate: number;
  oxygenSaturation: number;
  respiratoryRate: number;
  notes: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actorId: string;
  actorName: string;
  actorRole: Role;
  action: string;
  module: string;
  targetType: string;
  targetId: string;
  patientId?: string;
  workflowId?: string;
  status: 'SUCCESS' | 'FAILURE' | 'DENIED' | 'WARNING';
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  riskScore: number;
  ipAddress: string;
  device: string;
  sessionId: string;
  metadata?: Record<string, any>;
  previousValues?: Record<string, any>;
  newValues?: Record<string, any>;
  previousHash?: string;
  eventHash: string;
}

export interface SecurityIncident {
  id: string;
  detectedAt: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  affectedUserId?: string;
  relatedEventIds: string[];
  reason: string;
  assignedInvestigatorId?: string;
  status: 'OPEN' | 'INVESTIGATING' | 'RESOLVED' | 'FALSE_POSITIVE';
  investigationNotes: { timestamp: string; authorId: string; note: string }[];
}

export interface Anomaly {
  id: string;
  detectedAt: string;
  userId: string;
  relatedEventIds: string[];
  reason: string;
  riskScore: number; // 0-100
  status: 'OPEN' | 'RESOLVED' | 'DISMISSED';
  baselineMetric?: string;
  currentMetric?: string;
}
