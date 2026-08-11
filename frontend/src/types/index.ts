export type Role = 'ADMIN' | 'DOCTOR' | 'NURSE' | 'RECEPTIONIST' | 'PHARMACIST' | 'LAB_TECHNICIAN' | 'PATIENT';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  department?: string;
  status: 'ACTIVE' | 'INACTIVE';
  lastLogin?: string;
  phone?: string;
  avatarUrl?: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  bloodGroup: string;
  lastVisit: string;
  nextAppointment?: string;
  status: 'Active' | 'Discharged' | 'In-Patient' | 'Emergency';
  allergies: string[];
  currentMedications: string[];
  qrCode: string;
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
  userId: string;
  role: Role;
  action: string;
  module: string;
  targetId: string;
  status: 'Success' | 'Failure';
}
