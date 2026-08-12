import { useState } from 'react';
import { useSettingsStore } from '../../../store/settingsStore';
import { Shield, Key, MonitorSmartphone, AlertOctagon } from 'lucide-react';
import type { SecuritySettings } from '../../../types/settings';

export function SecurityConfig() {
  const { settings, updateSecuritySettings } = useSettingsStore();
  const [formData, setFormData] = useState<SecuritySettings>(settings.security);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : Number(value) 
    }));
  };

  const handleBlur = () => {
    updateSecuritySettings(formData);
  };

  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-500">
      
      <section>
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
          <Key size={18} className="text-primary-600" />
          Password Policy
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-slate-800">Minimum Length</label>
              <input 
                type="number" name="passwordMinLength" 
                value={formData.passwordMinLength} 
                onChange={handleChange} onBlur={handleBlur}
                className="w-16 px-2 py-1 bg-white border border-slate-300 rounded-lg text-center font-bold text-slate-700 outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-slate-800">Expiry (Days)</label>
              <input 
                type="number" name="passwordExpiryDays" 
                value={formData.passwordExpiryDays} 
                onChange={handleChange} onBlur={handleBlur}
                className="w-16 px-2 py-1 bg-white border border-slate-300 rounded-lg text-center font-bold text-slate-700 outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
          
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex flex-col gap-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="checkbox" name="requireUppercase" 
                checked={formData.requireUppercase} 
                onChange={(e) => { handleChange(e); updateSecuritySettings({ ...formData, requireUppercase: e.target.checked }); }}
                className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm font-bold text-slate-700">Require Uppercase Letters</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="checkbox" name="requireNumbers" 
                checked={formData.requireNumbers} 
                onChange={(e) => { handleChange(e); updateSecuritySettings({ ...formData, requireNumbers: e.target.checked }); }}
                className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm font-bold text-slate-700">Require Numbers</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="checkbox" name="requireSpecialChars" 
                checked={formData.requireSpecialChars} 
                onChange={(e) => { handleChange(e); updateSecuritySettings({ ...formData, requireSpecialChars: e.target.checked }); }}
                className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm font-bold text-slate-700">Require Special Characters</span>
            </label>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
          <MonitorSmartphone size={18} className="text-primary-600" />
          Session & Access Control
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl">
            <label className="block text-sm font-bold text-slate-800 mb-1">Max Failed Attempts</label>
            <span className="block text-xs text-slate-500 font-medium mb-3">Before account lockout</span>
            <input 
              type="number" name="maxFailedAttempts" 
              value={formData.maxFailedAttempts} 
              onChange={handleChange} onBlur={handleBlur}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg font-bold text-slate-700 outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl">
            <label className="block text-sm font-bold text-slate-800 mb-1">Lockout Duration</label>
            <span className="block text-xs text-slate-500 font-medium mb-3">Minutes to wait after lockout</span>
            <input 
              type="number" name="lockoutDurationMinutes" 
              value={formData.lockoutDurationMinutes} 
              onChange={handleChange} onBlur={handleBlur}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg font-bold text-slate-700 outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl">
            <label className="block text-sm font-bold text-slate-800 mb-1">Idle Timeout</label>
            <span className="block text-xs text-slate-500 font-medium mb-3">Minutes before auto-logout</span>
            <input 
              type="number" name="idleTimeoutMinutes" 
              value={formData.idleTimeoutMinutes} 
              onChange={handleChange} onBlur={handleBlur}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg font-bold text-slate-700 outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
          <AlertOctagon size={18} className="text-primary-600" />
          Advanced Security
        </h3>
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm divide-y divide-slate-100">
          
          <div className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
            <div>
              <div className="font-bold text-sm text-slate-800">Suspicious Login Detection</div>
              <div className="text-xs text-slate-500 mt-0.5">Alert on logins from unusual IP addresses or locations</div>
            </div>
            <button
              onClick={() => {
                const nv = !formData.suspiciousLoginDetection;
                setFormData(p => ({ ...p, suspiciousLoginDetection: nv }));
                updateSecuritySettings({ ...formData, suspiciousLoginDetection: nv });
              }}
              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
                formData.suspiciousLoginDetection ? 'bg-primary-600' : 'bg-slate-200'
              }`}
            >
              <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                formData.suspiciousLoginDetection ? 'translate-x-5' : 'translate-x-1'
              }`} />
            </button>
          </div>

          <div className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
            <div>
              <div className="font-bold text-sm text-slate-800">New Device Detection</div>
              <div className="text-xs text-slate-500 mt-0.5">Require email verification when logging in from a new device</div>
            </div>
            <button
              onClick={() => {
                const nv = !formData.newDeviceDetection;
                setFormData(p => ({ ...p, newDeviceDetection: nv }));
                updateSecuritySettings({ ...formData, newDeviceDetection: nv });
              }}
              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
                formData.newDeviceDetection ? 'bg-primary-600' : 'bg-slate-200'
              }`}
            >
              <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                formData.newDeviceDetection ? 'translate-x-5' : 'translate-x-1'
              }`} />
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
