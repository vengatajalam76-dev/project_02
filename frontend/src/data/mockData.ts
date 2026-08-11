import type { User, Patient, Appointment, Prescription, LabRequest, LabReport, Medicine, Invoice, TimelineEvent, NotificationItem, EmergencyCase, AuditLog } from '../types';

export const mockUsers: User[] = [
  { id: 'U-001', name: 'Dr. Sarah Jenkins', email: 'sarah.j@smartcare.com', role: 'DOCTOR', department: 'Cardiology', status: 'ACTIVE' },
  { id: 'U-002', name: 'James Wilson', email: 'james.w@smartcare.com', role: 'ADMIN', status: 'ACTIVE' },
  { id: 'U-003', name: 'Emily Chen', email: 'emily.c@smartcare.com', role: 'NURSE', department: 'ICU', status: 'ACTIVE' },
  { id: 'U-004', name: 'Michael Brown', email: 'michael.b@smartcare.com', role: 'RECEPTIONIST', department: 'Front Desk', status: 'ACTIVE' },
  { id: 'U-005', name: 'David Lee', email: 'david.l@smartcare.com', role: 'PHARMACIST', department: 'Pharmacy', status: 'ACTIVE' },
  { id: 'U-006', name: 'Sophia Taylor', email: 'sophia.t@smartcare.com', role: 'LAB_TECHNICIAN', department: 'Pathology', status: 'ACTIVE' },
  { id: 'U-007', name: 'John Doe', email: 'john.d@example.com', role: 'PATIENT', status: 'ACTIVE' },
];

export const mockPatients: Patient[] = [
  {
    id: 'P-1001',
    name: 'John Doe',
    age: 45,
    gender: 'Male',
    phone: '+1 555-0101',
    bloodGroup: 'O+',
    lastVisit: new Date().toISOString(),
    status: 'Active',
    allergies: ['Penicillin'],
    currentMedications: ['Aspirin 75mg'],
    qrCode: 'QR-P-1001-XYZ'
  },
  {
    id: 'P-1002',
    name: 'Alice Smith',
    age: 32,
    gender: 'Female',
    phone: '+1 555-0102',
    bloodGroup: 'A-',
    lastVisit: new Date(Date.now() - 86400000).toISOString(),
    status: 'Active',
    allergies: [],
    currentMedications: [],
    qrCode: 'QR-P-1002-XYZ'
  },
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
export const mockAuditLogs: AuditLog[] = [];
export const mockEmergencyCases: EmergencyCase[] = [];
