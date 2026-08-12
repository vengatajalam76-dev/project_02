import { useState } from 'react';
import { Settings, Building2, Shield, Bell, Calendar, DollarSign, Activity, FileText, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';
import { useSettingsStore } from '../../store/settingsStore';
import { HospitalConfig } from '../../components/admin/settings/HospitalConfig';
import { AppointmentConfig } from '../../components/admin/settings/AppointmentConfig';
import { NotificationConfig } from '../../components/admin/settings/NotificationConfig';
import { SecurityConfig } from '../../components/admin/settings/SecurityConfig';
import { SmartAdvisor } from '../../components/admin/settings/SmartAdvisor';
import { ChangeHistory } from '../../components/admin/settings/ChangeHistory';
import { SystemHealth } from '../../components/admin/settings/SystemHealth';
import { ImpactPreviewModal } from '../../components/admin/settings/ImpactPreviewModal';
import { cn } from '../../utils/cn';
import { format } from 'date-fns';

const SETTINGS_CATEGORIES = [
  { id: 'hospital', label: 'Hospital Configuration', icon: Building2 },
  { id: 'appointments', label: 'Appointments', icon: Calendar },
  { id: 'billing', label: 'Billing & Invoicing (Coming)', icon: DollarSign },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security & Access', icon: Shield },
  { id: 'system', label: 'System Health', icon: Activity },
  { id: 'advisor', label: 'Smart Advisor', icon: Activity },
  { id: 'history', label: 'Change History', icon: FileText },
];

export function SettingsDashboard() {
  const [activeCategory, setActiveCategory] = useState(SETTINGS_CATEGORIES[0].id);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showImpactModal, setShowImpactModal] = useState(false);
  const { lastUpdated } = useSettingsStore();

  const handleSave = () => {
    setShowImpactModal(true);
  };

  const confirmSave = () => {
    setShowImpactModal(false);
    setHasUnsavedChanges(false);
    // Real implementation would persist here if we used local state.
    // Since we write to Zustand directly, we just clear the warning.
  };

  const renderActiveCategory = () => {
    switch (activeCategory) {
      case 'hospital': return <HospitalConfig />;
      case 'appointments': return <AppointmentConfig />;
      case 'notifications': return <NotificationConfig />;
      case 'security': return <SecurityConfig />;
      case 'advisor': return <SmartAdvisor onNavigate={setActiveCategory} />;
      case 'history': return <ChangeHistory />;
      case 'system': return <SystemHealth />;
      default: return <div className="p-6 text-slate-500">Component in progress...</div>;
    }
  };

  return (
    <div className="p-4 md:p-6 max-w-[1600px] mx-auto space-y-6 animate-in fade-in duration-500 h-[calc(100vh-64px)] flex flex-col">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 shrink-0">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Settings className="text-primary-600" size={28} />
            ADMIN SETTINGS
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-0.5">Configure hospital operations, security, workflows, and system preferences.</p>
        </div>

        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-3">
            <button 
              className="px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-lg transition-colors shadow-sm flex items-center gap-2"
            >
              <RefreshCw size={16} /> Reset
            </button>
            <button 
              onClick={handleSave}
              className={cn(
                "px-5 py-2 text-white text-sm font-semibold rounded-lg transition-all shadow-sm flex items-center gap-2",
                hasUnsavedChanges 
                  ? "bg-amber-600 hover:bg-amber-700 ring-2 ring-amber-200 ring-offset-1" 
                  : "bg-slate-900 hover:bg-slate-800"
              )}
            >
              <CheckCircle2 size={16} />
              Save Changes
            </button>
          </div>
          <div className="text-[10px] font-mono text-slate-400 font-medium">
            Last configuration update: {format(new Date(lastUpdated), 'MMM d, yyyy HH:mm:ss')}
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        
        {/* Left Navigation */}
        <div className="lg:w-64 shrink-0 flex flex-col gap-1 overflow-y-auto pr-2 pb-6">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-3">Categories</div>
          {SETTINGS_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all text-left w-full",
                activeCategory === cat.id
                  ? "bg-primary-50 text-primary-700 shadow-sm border border-primary-100"
                  : "text-slate-600 hover:bg-slate-100 border border-transparent"
              )}
            >
              <cat.icon size={18} className={activeCategory === cat.id ? "text-primary-600" : "text-slate-400"} />
              {cat.label}
            </button>
          ))}
          
          {hasUnsavedChanges && (
            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-2">
              <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-800 font-medium">
                You have unsaved changes. Remember to save before leaving.
              </div>
            </div>
          )}
        </div>

        {/* Right Settings Panel */}
        <div className="flex-1 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col min-w-0">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 shrink-0">
            <h2 className="text-lg font-bold text-slate-800">
              {SETTINGS_CATEGORIES.find(c => c.id === activeCategory)?.label}
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            {renderActiveCategory()}
          </div>
        </div>
      </div>

      <ImpactPreviewModal 
        isOpen={showImpactModal}
        onClose={() => setShowImpactModal(false)}
        onConfirm={confirmSave}
      />
    </div>
  );
}
