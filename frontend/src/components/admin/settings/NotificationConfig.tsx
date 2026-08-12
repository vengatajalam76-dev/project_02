import { useState } from 'react';
import { useSettingsStore } from '../../../store/settingsStore';
import { Bell, Smartphone, Mail, Globe } from 'lucide-react';
import type { NotificationSettings } from '../../../types/settings';

export function NotificationConfig() {
  const { settings, updateNotificationSettings } = useSettingsStore();
  const [formData, setFormData] = useState<NotificationSettings>(settings.notifications);

  const handleToggle = (category: keyof NotificationSettings, channel: 'inApp' | 'email' | 'sms') => {
    const updated = {
      ...formData,
      [category]: {
        ...formData[category],
        [channel]: !formData[category][channel]
      }
    };
    setFormData(updated);
    updateNotificationSettings(updated);
  };

  const categories: { key: keyof NotificationSettings; label: string; desc: string }[] = [
    { key: 'appointments', label: 'Appointments', desc: 'Reminders, cancellations, and reschedules' },
    { key: 'labResults', label: 'Laboratory Results', desc: 'Critical alerts and completed reports' },
    { key: 'prescriptions', label: 'Prescriptions', desc: 'New prescriptions and refill requests' },
    { key: 'billing', label: 'Billing & Invoices', desc: 'Payment receipts and overdue alerts' },
    { key: 'emergency', label: 'Emergency Alerts', desc: 'Code blue and critical response triggers' },
    { key: 'security', label: 'Security Alerts', desc: 'Suspicious logins and access requests' },
    { key: 'system', label: 'System Updates', desc: 'Maintenance and downtime notices' },
  ];

  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-500">
      
      <section>
        <div className="mb-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center gap-2 mb-1">
            <Bell size={18} className="text-primary-600" />
            Notification Channels
          </h3>
          <p className="text-xs text-slate-500 font-medium">Configure how alerts are delivered across the organization.</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <div className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider">
            <div className="col-span-6">Category</div>
            <div className="col-span-2 flex items-center justify-center gap-1.5"><Globe size={14} className="text-slate-400"/> In-App</div>
            <div className="col-span-2 flex items-center justify-center gap-1.5"><Mail size={14} className="text-slate-400"/> Email</div>
            <div className="col-span-2 flex items-center justify-center gap-1.5"><Smartphone size={14} className="text-slate-400"/> SMS</div>
          </div>
          
          <div className="divide-y divide-slate-100">
            {categories.map((cat) => (
              <div key={cat.key} className="grid grid-cols-12 gap-4 px-4 py-4 items-center hover:bg-slate-50/50 transition-colors">
                <div className="col-span-6">
                  <div className="font-bold text-sm text-slate-800">{cat.label}</div>
                  <div className="text-xs text-slate-500">{cat.desc}</div>
                </div>
                
                {(['inApp', 'email', 'sms'] as const).map(channel => (
                  <div key={channel} className="col-span-2 flex justify-center">
                    <button
                      onClick={() => handleToggle(cat.key, channel)}
                      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
                        formData[cat.key][channel] ? 'bg-primary-600' : 'bg-slate-200'
                      }`}
                    >
                      <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                        formData[cat.key][channel] ? 'translate-x-5' : 'translate-x-1'
                      }`} />
                    </button>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
