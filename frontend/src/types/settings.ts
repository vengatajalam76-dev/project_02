export type WorkingDay = 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY';

export interface WorkingHours {
  day: WorkingDay;
  enabled: boolean;
  open: string; // HH:mm
  close: string; // HH:mm
}

export interface HospitalSettings {
  name: string;
  id: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  email: string;
  website: string;
  emergencyContact: string;
  timezone: string;
  dateFormat: string;
  timeFormat: string;
  currency: string;
  workingHours: WorkingHours[];
}

export interface SecuritySettings {
  passwordMinLength: number;
  passwordExpiryDays: number;
  requireSpecialChars: boolean;
  requireNumbers: boolean;
  requireUppercase: boolean;
  maxFailedAttempts: number;
  lockoutDurationMinutes: number;
  sessionTimeoutMinutes: number;
  maxActiveSessions: number;
  idleTimeoutMinutes: number;
  suspiciousLoginDetection: boolean;
  newDeviceDetection: boolean;
}

export interface NotificationSettings {
  appointments: { inApp: boolean; email: boolean; sms: boolean };
  labResults: { inApp: boolean; email: boolean; sms: boolean };
  prescriptions: { inApp: boolean; email: boolean; sms: boolean };
  billing: { inApp: boolean; email: boolean; sms: boolean };
  emergency: { inApp: boolean; email: boolean; sms: boolean };
  security: { inApp: boolean; email: boolean; sms: boolean };
  system: { inApp: boolean; email: boolean; sms: boolean };
}

export interface AppointmentSettings {
  defaultDurationMinutes: number;
  maxAppointmentsPerDoctor: number;
  bufferTimeMinutes: number;
  cancellationWindowHours: number;
  reschedulingWindowHours: number;
}

export interface BillingSettings {
  currency: string;
  taxPercentage: number;
  defaultConsultationCharge: number;
  invoicePrefix: string;
  nextInvoiceNumber: number;
}

export interface SystemHealthStatus {
  service: string;
  status: 'CONNECTED' | 'DEGRADED' | 'OFFLINE' | 'NOT_CONFIGURED';
  latency?: number;
  lastChecked: string;
}

export interface AppSettings {
  hospital: HospitalSettings;
  security: SecuritySettings;
  notifications: NotificationSettings;
  appointments: AppointmentSettings;
  billing: BillingSettings;
}
