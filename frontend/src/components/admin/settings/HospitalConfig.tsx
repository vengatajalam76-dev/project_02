import { useState } from 'react';
import { useSettingsStore } from '../../../store/settingsStore';
import { Building2, Globe, Clock, Phone, Mail, MapPin } from 'lucide-react';
import type { HospitalSettings, WorkingHours } from '../../../types/settings';

export function HospitalConfig() {
  const { settings, updateHospitalSettings } = useSettingsStore();
  const [formData, setFormData] = useState<HospitalSettings>(settings.hospital);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleWorkingHourChange = (index: number, field: keyof WorkingHours, value: string | boolean) => {
    const newHours = [...formData.workingHours];
    newHours[index] = { ...newHours[index], [field]: value };
    setFormData(prev => ({ ...prev, workingHours: newHours }));
  };

  // In a real app, this would be tied to the global Save button via context or Zustand.
  // For now, we auto-save to global state on blur or just provide a local save if needed.
  // Since the parent manages "hasUnsavedChanges", it's best to push changes up to Zustand.
  // Wait, if parent manages it, we should update Zustand directly for simplicity in this demo.

  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-500">
      
      <section>
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
          <Building2 size={18} className="text-primary-600" />
          General Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Hospital Name</label>
            <input 
              type="text" name="name" value={formData.name} onChange={handleChange} onBlur={() => updateHospitalSettings(formData)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Hospital ID</label>
            <input 
              type="text" name="id" value={formData.id} disabled
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 text-slate-500 rounded-lg outline-none text-sm cursor-not-allowed"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">Address</label>
            <div className="relative">
              <MapPin size={16} className="absolute left-3 top-2.5 text-slate-400" />
              <input 
                type="text" name="address" value={formData.address} onChange={handleChange} onBlur={() => updateHospitalSettings(formData)}
                className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">City</label>
            <input 
              type="text" name="city" value={formData.city} onChange={handleChange} onBlur={() => updateHospitalSettings(formData)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm"
            />
          </div>
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-xs font-semibold text-slate-700 mb-1">State</label>
              <input 
                type="text" name="state" value={formData.state} onChange={handleChange} onBlur={() => updateHospitalSettings(formData)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm"
              />
            </div>
            <div className="w-1/2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">ZIP / Postal</label>
              <input 
                type="text" name="zip" value={formData.zip} onChange={handleChange} onBlur={() => updateHospitalSettings(formData)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm"
              />
            </div>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
          <Phone size={18} className="text-primary-600" />
          Contact Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Phone</label>
            <input 
              type="text" name="phone" value={formData.phone} onChange={handleChange} onBlur={() => updateHospitalSettings(formData)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Emergency Contact</label>
            <input 
              type="text" name="emergencyContact" value={formData.emergencyContact} onChange={handleChange} onBlur={() => updateHospitalSettings(formData)}
              className="w-full px-3 py-2 bg-rose-50 border border-rose-200 text-rose-900 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none transition-all text-sm font-semibold"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-2.5 text-slate-400" />
              <input 
                type="email" name="email" value={formData.email} onChange={handleChange} onBlur={() => updateHospitalSettings(formData)}
                className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Website</label>
            <div className="relative">
              <Globe size={16} className="absolute left-3 top-2.5 text-slate-400" />
              <input 
                type="text" name="website" value={formData.website} onChange={handleChange} onBlur={() => updateHospitalSettings(formData)}
                className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm"
              />
            </div>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
          <Clock size={18} className="text-primary-600" />
          Working Hours
        </h3>
        <div className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden">
          <div className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-slate-200 bg-slate-100/50 text-xs font-bold text-slate-500 uppercase tracking-wider">
            <div className="col-span-4">Day</div>
            <div className="col-span-4 text-center">Opening Time</div>
            <div className="col-span-4 text-center">Closing Time</div>
          </div>
          <div className="divide-y divide-slate-200">
            {formData.workingHours.map((wh, index) => (
              <div key={wh.day} className={`grid grid-cols-12 gap-4 px-4 py-3 items-center ${!wh.enabled && 'opacity-50 grayscale bg-slate-100'}`}>
                <div className="col-span-4 flex items-center gap-3">
                  <input 
                    type="checkbox" 
                    checked={wh.enabled}
                    onChange={(e) => { handleWorkingHourChange(index, 'enabled', e.target.checked); updateHospitalSettings(formData); }}
                    className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-sm font-semibold text-slate-700 capitalize">{wh.day.toLowerCase()}</span>
                </div>
                <div className="col-span-4 flex justify-center">
                  <input 
                    type="time" 
                    value={wh.open}
                    disabled={!wh.enabled}
                    onChange={(e) => handleWorkingHourChange(index, 'open', e.target.value)}
                    onBlur={() => updateHospitalSettings(formData)}
                    className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm disabled:bg-slate-50"
                  />
                </div>
                <div className="col-span-4 flex justify-center">
                  <input 
                    type="time" 
                    value={wh.close}
                    disabled={!wh.enabled}
                    onChange={(e) => handleWorkingHourChange(index, 'close', e.target.value)}
                    onBlur={() => updateHospitalSettings(formData)}
                    className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm disabled:bg-slate-50"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
