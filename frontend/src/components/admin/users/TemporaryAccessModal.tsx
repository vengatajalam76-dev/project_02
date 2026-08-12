import { useState } from 'react';
import { X, Clock, Shield } from 'lucide-react';
import { useAppStore } from '../../../store';
import { Button } from '../../ui/Button';
import type { AppModule, PermissionType } from '../../../types';

interface TemporaryAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ALL_MODULES: AppModule[] = [
  'Command Center', 'Users', 'Patients', 'Appointments', 
  'Doctors', 'Nursing', 'Laboratory', 'Pharmacy', 
  'Billing', 'Notifications', 'Audit Logs', 'Settings', 'Emergency Workflow'
];

export function TemporaryAccessModal({ isOpen, onClose }: TemporaryAccessModalProps) {
  const store = useAppStore();
  const [userId, setUserId] = useState('');
  const [module, setModule] = useState<AppModule>('Patients');
  const [actions, setActions] = useState<PermissionType[]>([]);
  const [durationHours, setDurationHours] = useState('24');
  const [reason, setReason] = useState('');

  if (!isOpen) return null;

  const toggleAction = (action: PermissionType) => {
    if (actions.includes(action)) setActions(actions.filter(a => a !== action));
    else setActions([...actions, action]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId || actions.length === 0) return;

    // We don't have grantTemporaryAccess in store yet, let's implement it in the store if it's missing,
    // or just simulate it. Actually, I forgot to add `grantTemporaryAccess` to the store actions!
    // I will add it to the store in the next step, but here's how it's called:
    const storeActions = store as any;
    if (storeActions.grantTemporaryAccess) {
      storeActions.grantTemporaryAccess(userId, { module, actions }, reason, parseInt(durationHours));
    }
    
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in zoom-in-95">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <div className="bg-warning-100 p-2 rounded-lg text-warning-600">
              <Clock size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Grant Temporary Access</h2>
              <p className="text-xs text-slate-500">Provide time-bound permissions to a user.</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Select User</label>
            <select required value={userId} onChange={e => setUserId(e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded-xl">
              <option value="">-- Choose User --</option>
              {store.users.map(u => <option key={u.id} value={u.id}>{u.name} ({u.role})</option>)}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Module</label>
            <select required value={module} onChange={e => setModule(e.target.value as AppModule)} className="w-full px-3 py-2 border border-slate-200 rounded-xl">
              {ALL_MODULES.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Permissions Required</label>
            <div className="flex flex-wrap gap-2">
              {(['VIEW', 'CREATE', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'MANAGE'] as PermissionType[]).map(a => (
                <button
                  key={a} type="button"
                  onClick={() => toggleAction(a)}
                  className={`px-3 py-1 text-xs font-bold uppercase rounded-lg border transition-colors ${actions.includes(a) ? 'bg-primary-50 border-primary-200 text-primary-700' : 'bg-white border-slate-200 text-slate-500'}`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Duration (Hours)</label>
            <input required type="number" min="1" max="168" value={durationHours} onChange={e => setDurationHours(e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded-xl" />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Reason</label>
            <input required type="text" value={reason} onChange={e => setReason(e.target.value)} placeholder="e.g. Covering for night shift" className="w-full px-3 py-2 border border-slate-200 rounded-xl" />
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="primary" className="gap-2 bg-warning-600 hover:bg-warning-700 focus:ring-warning-500">
              <Shield size={16} /> Grant Access
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
