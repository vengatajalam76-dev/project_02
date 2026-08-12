import { Shield } from 'lucide-react';
import { AuditKPIs } from '../../components/admin/audit/AuditKPIs';
import { LiveEventStream } from '../../components/admin/audit/LiveEventStream';
import { AuditTable } from '../../components/admin/audit/AuditTable';
import { AdvancedFilterPanel } from '../../components/admin/audit/AdvancedFilterPanel';
import { AnomalyDetectionEngine } from '../../components/admin/audit/AnomalyDetectionEngine';
import { AuditAnalytics } from '../../components/admin/audit/AuditAnalytics';
import { auditService } from '../../services/auditService';
import { useAppStore } from '../../store';
import { useState } from 'react';

export function AuditDashboard() {
  const auditLogs = useAppStore(state => state.auditLogs);
  const [integrityStatus, setIntegrityStatus] = useState<'IDLE' | 'VERIFYING' | 'VALID' | 'CORRUPTED'>('IDLE');

  const handleVerifyIntegrity = () => {
    setIntegrityStatus('VERIFYING');
    setTimeout(() => {
      const result = auditService.verifyAuditIntegrity(auditLogs);
      setIntegrityStatus(result.isValid ? 'VALID' : 'CORRUPTED');
    }, 1500); // Simulate some processing time
  };

  return (
    <div className="p-4 md:p-6 max-w-[1600px] mx-auto space-y-4 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Shield className="text-primary-600" size={28} />
            AUDIT INTELLIGENCE CENTER
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-0.5">Monitor, investigate, and understand activity across SmartCare.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 bg-slate-100 rounded-lg text-sm font-medium text-slate-600 border border-slate-200">
            Today ▼
          </div>
          <button 
            onClick={handleVerifyIntegrity}
            disabled={integrityStatus === 'VERIFYING'}
            className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm disabled:opacity-75 flex items-center gap-2"
          >
            {integrityStatus === 'VERIFYING' ? 'Verifying...' : 
             integrityStatus === 'VALID' ? 'Verified ✓' : 
             integrityStatus === 'CORRUPTED' ? 'Warning ⚠' : 
             'Refresh Data'}
          </button>
          <button className="px-4 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-lg transition-colors shadow-sm">
            Export
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <AuditKPIs />

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
        
        {/* Main Left Column */}
        <div className="xl:col-span-3 flex flex-col gap-4">
          <LiveEventStream />
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4">
            <AdvancedFilterPanel />
            <div className="mt-4">
              <AuditTable />
            </div>
          </div>
        </div>

        {/* Intelligence Right Sidebar */}
        <div className="xl:col-span-1 flex flex-col gap-4">
          
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 flex-1">
            <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-3 flex items-center gap-2">
              Behavioral Intelligence
            </h2>
            <AnomalyDetectionEngine />
          </div>
        </div>
      </div>
      
      {/* Analytics Section */}
      <AuditAnalytics />
    </div>
  );
}
