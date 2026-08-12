import { useState } from 'react';
import { useSettingsStore } from '../../../store/settingsStore';
import { Calendar, Clock, RotateCcw } from 'lucide-react';
import type { AppointmentSettings } from '../../../types/settings';

export function AppointmentConfig() {
  const { settings, updateAppointmentSettings } = useSettingsStore();
  const [formData, setFormData] = useState<AppointmentSettings>(settings.appointments);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: Number(value) }));
  };

  const handleBlur = () => {
    updateAppointmentSettings(formData);
  };

  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-500">
      
      <section>
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
          <Calendar size={18} className="text-primary-600" />
          Scheduling Rules
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center justify-between">
            <div>
              <label className="block text-sm font-bold text-slate-800">Default Duration</label>
              <span className="text-xs text-slate-500 font-medium">Standard slot length (minutes)</span>
            </div>
            <div className="w-24">
              <input 
                type="number" name="defaultDurationMinutes" 
                value={formData.defaultDurationMinutes} 
                onChange={handleChange} onBlur={handleBlur}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-center font-bold text-slate-700 outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
          
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center justify-between">
            <div>
              <label className="block text-sm font-bold text-slate-800">Buffer Time</label>
              <span className="text-xs text-slate-500 font-medium">Gap between appointments (minutes)</span>
            </div>
            <div className="w-24">
              <input 
                type="number" name="bufferTimeMinutes" 
                value={formData.bufferTimeMinutes} 
                onChange={handleChange} onBlur={handleBlur}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-center font-bold text-slate-700 outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
          
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center justify-between">
            <div>
              <label className="block text-sm font-bold text-slate-800">Max Daily Appointments</label>
              <span className="text-xs text-slate-500 font-medium">Limit per doctor per day</span>
            </div>
            <div className="w-24">
              <input 
                type="number" name="maxAppointmentsPerDoctor" 
                value={formData.maxAppointmentsPerDoctor} 
                onChange={handleChange} onBlur={handleBlur}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-center font-bold text-slate-700 outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
          <RotateCcw size={18} className="text-primary-600" />
          Cancellation & Rescheduling
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center justify-between">
            <div>
              <label className="block text-sm font-bold text-slate-800">Cancellation Window</label>
              <span className="text-xs text-slate-500 font-medium">Hours before allowed cancellation</span>
            </div>
            <div className="w-24 relative">
              <input 
                type="number" name="cancellationWindowHours" 
                value={formData.cancellationWindowHours} 
                onChange={handleChange} onBlur={handleBlur}
                className="w-full pl-3 pr-8 py-2 bg-white border border-slate-300 rounded-lg text-center font-bold text-slate-700 outline-none focus:ring-2 focus:ring-primary-500"
              />
              <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-bold">hr</span>
            </div>
          </div>
          
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center justify-between">
            <div>
              <label className="block text-sm font-bold text-slate-800">Rescheduling Window</label>
              <span className="text-xs text-slate-500 font-medium">Hours before allowed rescheduling</span>
            </div>
            <div className="w-24 relative">
              <input 
                type="number" name="reschedulingWindowHours" 
                value={formData.reschedulingWindowHours} 
                onChange={handleChange} onBlur={handleBlur}
                className="w-full pl-3 pr-8 py-2 bg-white border border-slate-300 rounded-lg text-center font-bold text-slate-700 outline-none focus:ring-2 focus:ring-primary-500"
              />
              <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-bold">hr</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
