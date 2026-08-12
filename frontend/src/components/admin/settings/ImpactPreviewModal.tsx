import { AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import { cn } from '../../../utils/cn';

interface ImpactPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function ImpactPreviewModal({ isOpen, onClose, onConfirm }: ImpactPreviewModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
        
        <div className="p-6 border-b border-slate-100 bg-amber-50/50 flex flex-col items-center text-center">
          <div className="h-16 w-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mb-4">
            <AlertTriangle size={32} />
          </div>
          <h2 className="text-xl font-black text-slate-900 mb-2">Configuration Impact Preview</h2>
          <p className="text-sm text-slate-600 font-medium">You are about to apply critical changes to system behavior. Please review the expected impact.</p>
        </div>

        <div className="p-6 bg-slate-50 border-b border-slate-100">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Systemic Impact</h3>
          
          <div className="space-y-3">
            <div className="flex items-start gap-3 bg-white p-3 rounded-lg border border-emerald-100 shadow-sm">
              <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-slate-800">New appointments will use updated durations</div>
                <div className="text-xs text-slate-500 mt-0.5">Existing appointments remain unaffected.</div>
              </div>
            </div>
            
            <div className="flex items-start gap-3 bg-white p-3 rounded-lg border border-amber-100 shadow-sm">
              <AlertTriangle size={18} className="text-amber-500 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-slate-800">Doctor schedules may contain more available slots</div>
                <div className="text-xs text-slate-500 mt-0.5">The algorithm will recalculate availability automatically.</div>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white p-3 rounded-lg border border-emerald-100 shadow-sm">
              <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-slate-800">Security policies updated across all active sessions</div>
                <div className="text-xs text-slate-500 mt-0.5">Users will not be logged out immediately.</div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 bg-white flex items-center justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={onConfirm}
            className="px-5 py-2.5 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors shadow-sm flex items-center gap-2"
          >
            Apply Changes <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </div>
  );
}
