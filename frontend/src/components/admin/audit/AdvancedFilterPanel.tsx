-- Active: 1786266129270@@127.0.0.1@3306@mysql
import { Filter, Calendar, Users, Activity, Shield, X } from 'lucide-react';
import { useState } from 'react';

export function AdvancedFilterPanel() {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 font-medium text-sm transition-colors mb-6"
      >
        <Filter size={16} />
        Advanced Filters
      </button> 
    );     
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-8 animate-in slide-in-from-top-4 duration-300">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Filter size={20} className="text-primary-500" />
          Advanced Filters
        </h3>
        <button 
          onClick={() => setIsOpen(false)}
          className="p-2 text-slate-400 hover:text-slate-600 rounded-lg transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase mb-2 flex items-center gap-2">
            <Calendar size={14} /> Date Range
          </label>
          <select className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 outline-none">
            <option>Today</option>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>Custom Range...</option>
          </select>
        </div>
        ......................................................................................................................................................
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase mb-2 flex items-center gap-2">
            <Users size={14} /> Role
          </label>
          <select className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 outline-none">
            <option>All Roles</option>
            <option>ADMIN</option>
            <option>DOCTOR</option>
            <option>NURSE</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase mb-2 flex items-center gap-2">
            <Activity size={14} /> Module
          </label>
          <select className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 outline-none">
            <option>All Modules</option>
            <option>Authentication</option>
            <option>Patients</option>
            <option>Settings</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase mb-2 flex items-center gap-2">
            <Shield size={14} /> Risk Level
          </label>
          <select className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 outline-none">
            <option>All Levels</option>
            <option>CRITICAL</option>
            <option>HIGH</option>
            <option>MEDIUM</option>
            <option>LOW</option>
          </select>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 mt-6 pt-6 border-t border-slate-100">
        <button className="px-4 py-2 text-sm font-semibold text-slate-500 hover:text-slate-700 transition-colors">
          Clear Filters
        </button>
        <button className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm">
          Apply Filters
        </button>
      </div>
    </div>
  );
}
