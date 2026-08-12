import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useAppStore } from './index';
import type { AppSettings, HospitalSettings, SecuritySettings, NotificationSettings, AppointmentSettings, BillingSettings } from '../types/settings';

// Default Configurations
const defaultHospital: HospitalSettings = {
  name: 'SmartCare General Hospital',
  id: 'HOSP-001',
  address: '123 Medical Plaza',
  city: 'Metropolis',
  state: 'NY',
  zip: '10001',
  phone: '+1 (555) 123-4567',
  email: 'admin@smartcare.local',
  website: 'www.smartcare.local',
  emergencyContact: '+1 (555) 911-0000',
  timezone: 'America/New_York',
  dateFormat: 'MM/DD/YYYY',
  timeFormat: '24h',
  currency: 'USD',
  workingHours: [
    { day: 'MONDAY', enabled: true, open: '08:00', close: '18:00' },
    { day: 'TUESDAY', enabled: true, open: '08:00', close: '18:00' },
    { day: 'WEDNESDAY', enabled: true, open: '08:00', close: '18:00' },
    { day: 'THURSDAY', enabled: true, open: '08:00', close: '18:00' },
    { day: 'FRIDAY', enabled: true, open: '08:00', close: '18:00' },
    { day: 'SATURDAY', enabled: true, open: '09:00', close: '14:00' },
    { day: 'SUNDAY', enabled: false, open: '00:00', close: '00:00' }
  ]
};

const defaultSecurity: SecuritySettings = {
  passwordMinLength: 8,
  passwordExpiryDays: 90,
  requireSpecialChars: true,
  requireNumbers: true,
  requireUppercase: true,
  maxFailedAttempts: 5,
  lockoutDurationMinutes: 30,
  sessionTimeoutMinutes: 60,
  maxActiveSessions: 3,
  idleTimeoutMinutes: 15,
  suspiciousLoginDetection: true,
  newDeviceDetection: true
};

const defaultNotifications: NotificationSettings = {
  appointments: { inApp: true, email: true, sms: false },
  labResults: { inApp: true, email: false, sms: false },
  prescriptions: { inApp: true, email: false, sms: false },
  billing: { inApp: true, email: true, sms: false },
  emergency: { inApp: true, email: true, sms: true },
  security: { inApp: true, email: true, sms: false },
  system: { inApp: true, email: false, sms: false },
};

const defaultAppointments: AppointmentSettings = {
  defaultDurationMinutes: 30,
  maxAppointmentsPerDoctor: 20,
  bufferTimeMinutes: 5,
  cancellationWindowHours: 24,
  reschedulingWindowHours: 12
};

const defaultBilling: BillingSettings = {
  currency: 'USD',
  taxPercentage: 5,
  defaultConsultationCharge: 150,
  invoicePrefix: 'INV-',
  nextInvoiceNumber: 10001
};

interface SettingsState {
  settings: AppSettings;
  lastUpdated: string;
  
  updateHospitalSettings: (settings: Partial<HospitalSettings>) => void;
  updateSecuritySettings: (settings: Partial<SecuritySettings>) => void;
  updateNotificationSettings: (settings: Partial<NotificationSettings>) => void;
  updateAppointmentSettings: (settings: Partial<AppointmentSettings>) => void;
  updateBillingSettings: (settings: Partial<BillingSettings>) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      settings: {
        hospital: defaultHospital,
        security: defaultSecurity,
        notifications: defaultNotifications,
        appointments: defaultAppointments,
        billing: defaultBilling
      },
      lastUpdated: new Date().toISOString(),

      updateHospitalSettings: (newSettings) => {
        set((state) => ({
          settings: { ...state.settings, hospital: { ...state.settings.hospital, ...newSettings } },
          lastUpdated: new Date().toISOString()
        }));
        useAppStore.getState().logAudit('Updated Hospital Settings', 'Settings', 'SYSTEM', { newSettings });
      },

      updateSecuritySettings: (newSettings) => {
        set((state) => ({
          settings: { ...state.settings, security: { ...state.settings.security, ...newSettings } },
          lastUpdated: new Date().toISOString()
        }));
        useAppStore.getState().logAudit('Updated Security Settings', 'Settings', 'SYSTEM', { newSettings });
      },

      updateNotificationSettings: (newSettings) => {
        set((state) => ({
          settings: { ...state.settings, notifications: { ...state.settings.notifications, ...newSettings } },
          lastUpdated: new Date().toISOString()
        }));
        useAppStore.getState().logAudit('Updated Notification Settings', 'Settings', 'SYSTEM');
      },

      updateAppointmentSettings: (newSettings) => {
        set((state) => ({
          settings: { ...state.settings, appointments: { ...state.settings.appointments, ...newSettings } },
          lastUpdated: new Date().toISOString()
        }));
        useAppStore.getState().logAudit('Updated Appointment Settings', 'Settings', 'SYSTEM', { newSettings });
      },

      updateBillingSettings: (newSettings) => {
        set((state) => ({
          settings: { ...state.settings, billing: { ...state.settings.billing, ...newSettings } },
          lastUpdated: new Date().toISOString()
        }));
        useAppStore.getState().logAudit('Updated Billing Settings', 'Settings', 'SYSTEM');
      }
    }),
    {
      name: 'smartcare-settings-storage',
      version: 1,
    }
  )
);
