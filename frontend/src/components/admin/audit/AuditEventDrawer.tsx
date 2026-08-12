import { X, ShieldAlert, Zap, Shield, Activity, User, Monitor, Clock, FileText, Lock, Network } from 'lucide-react';
import { cn } from '../../../utils/cn';
import type { AuditLog } from '../../../types';
import { format } from 'date-fns';

interface AuditEventDrawerProps {
  event: AuditLog | null;
  isOpen: boolean;
  onClose: () => void;
}

export function AuditEventDrawer({ event, isOpen, onClose }: AuditEventDrawerProps) {
  if (!event) return null;

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'CRITICAL': return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'HIGH': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'MEDIUM': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'LOW': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'CRITICAL': return <ShieldAlert size={18} />;
      case 'HIGH': return <ShieldAlert size={18} />;
      case 'MEDIUM': return <Zap size={18} />;
      case 'LOW': return <Shield size={18} />;
      default: return <Activity size={18} />;
    }
  };

  return (
    <>
      <div 
        className={cn(
          "fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />
      <div 
        className={cn(
          "fixed inset-y-0 right-0 w-full md:w-[600px] bg-slate-50 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex-shrink-0 bg-white border-b border-slate-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h2 className="text-xl font-bold text-slate-900">Audit Event Details</h2>
                <span className={cn("flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border", getRiskColor(event.riskLevel))}>
                  {getRiskIcon(event.riskLevel)}
                  {event.riskLevel} RISK
                </span>
              </div>
              <p className="text-sm font-mono text-slate-500">{event.id}</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <X size={24} />
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
              <Clock className="text-primary-500" size={20} />
              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Timestamp</p>
                <p className="text-sm font-medium text-slate-900">
                  {format(new Date(event.timestamp), 'MMM d, yyyy HH:mm:ss')}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
              <Activity className={event.status === 'SUCCESS' ? 'text-emerald-500' : 'text-rose-500'} size={20} />
              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Status</p>
                <p className={cn("text-sm font-bold", event.status === 'SUCCESS' ? 'text-emerald-700' : 'text-rose-700')}>
                  {event.status}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          
          {/* Identity Context */}
          <section>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <User size={16} className="text-slate-400" />
              Identity Context
            </h3>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 grid grid-cols-2 gap-y-4 gap-x-6">
              <div>
                <p className="text-xs text-slate-500 mb-1">Actor Name</p>
                <p className="text-sm font-semibold text-slate-900">{event.actorName}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Actor Role</p>
                <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2 py-1 rounded-md">{event.actorRole}</span>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Actor ID</p>
                <p className="text-sm font-mono text-slate-700 bg-slate-50 px-2 py-1 rounded border border-slate-100 inline-block">{event.actorId}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Session ID</p>
                <p className="text-sm font-mono text-slate-700 bg-slate-50 px-2 py-1 rounded border border-slate-100 inline-block">{event.sessionId}</p>
              </div>
            </div>
          </section>

          {/* Action Details */}
          <section>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <FileText size={16} className="text-slate-400" />
              Action Details
            </h3>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Action Attempted</p>
                  <p className="text-sm font-bold text-slate-900">{event.action}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Module</p>
                  <p className="text-sm font-medium text-slate-700">{event.module}</p>
                </div>
              </div>
              
              <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Target Type</p>
                  <p className="text-sm font-medium text-slate-700">{event.targetType}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Target ID</p>
                  <p className="text-sm font-mono text-slate-700 bg-slate-50 px-2 py-1 rounded border border-slate-100 inline-block">{event.targetId}</p>
                </div>
              </div>
              
              {event.metadata && event.metadata.reason && (
                <div className="pt-4 border-t border-slate-100">
                  <p className="text-xs text-slate-500 mb-1">System Reason</p>
                  <p className="text-sm text-amber-700 bg-amber-50 p-3 rounded-lg border border-amber-100">
                    {event.metadata.reason}
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Network & Device */}
          <section>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Network size={16} className="text-slate-400" />
              Network & Device
            </h3>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-50 rounded-lg border border-slate-100 text-slate-400">
                  <Monitor size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">IP Address</p>
                  <p className="text-sm font-mono text-slate-700">{event.ipAddress}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-0.5">User Agent</p>
                <p className="text-sm text-slate-700 truncate" title={event.device}>{event.device}</p>
              </div>
            </div>
          </section>

          {/* Security & Integrity */}
          <section>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Lock size={16} className="text-slate-400" />
              Security & Integrity
            </h3>
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 text-slate-300">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Risk Score</p>
                  <div className="flex items-end gap-2">
                    <span className="text-3xl font-black text-white">{event.riskScore}</span>
                    <span className="text-xs text-slate-500 mb-1">/ 100</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Event Hash (SHA-256)</p>
                  <p className="text-xs font-mono text-emerald-400 break-all">{event.eventHash}</p>
                  {event.previousHash && (
                    <>
                      <p className="text-xs text-slate-500 mt-2 mb-1">Previous Hash</p>
                      <p className="text-xs font-mono text-slate-400 break-all">{event.previousHash}</p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>
    </>
  );
}
