import { useState } from 'react';
import { Shield, Save, Check } from 'lucide-react';
import { useAppStore } from '../../../store';
import { Button } from '../../ui/Button';
import type { AppModule, PermissionType } from '../../../types';
import { cn } from '../../../utils/cn';

const ALL_MODULES: AppModule[] = [
  'Command Center', 'Users', 'Patients', 'Appointments', 
  'Doctors', 'Nursing', 'Laboratory', 'Pharmacy', 
  'Billing', 'Notifications', 'Audit Logs', 'Settings', 'Emergency Workflow'
];
const ALL_ACTIONS: PermissionType[] = ['VIEW', 'CREATE', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'MANAGE'];

export function PermissionMatrix() {
  const store = useAppStore();
  const [selectedRole, setSelectedRole] = useState(store.roles[0]?.id || '');
  const [isSaving, setIsSaving] = useState(false);

  const role = store.roles.find(r => r.id === selectedRole);
  
  // Local state for editing before saving
  const [localPermissions, setLocalPermissions] = useState(role?.basePermissions || []);

  // Update local state when role changes
  const handleRoleChange = (roleId: string) => {
    setSelectedRole(roleId);
    const newRole = store.roles.find(r => r.id === roleId);
    if (newRole) setLocalPermissions(newRole.basePermissions);
  };

  const togglePermission = (module: AppModule, action: PermissionType) => {
    const existingModIndex = localPermissions.findIndex(p => p.module === module);
    let newPerms = [...localPermissions];
    
    if (existingModIndex >= 0) {
      const mod = newPerms[existingModIndex];
      if (mod.actions.includes(action)) {
        mod.actions = mod.actions.filter(a => a !== action);
      } else {
        mod.actions = [...mod.actions, action];
      }
      newPerms[existingModIndex] = mod;
    } else {
      newPerms.push({ module, actions: [action] });
    }
    
    setLocalPermissions(newPerms);
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      store.updateRolePermissions(selectedRole, localPermissions);
      setIsSaving(false);
      store.addNotification({
        userId: store.currentUser?.id || 'U-002',
        category: 'SUCCESS',
        message: 'Role permissions updated successfully.'
      });
    }, 500);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 p-6 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Shield className="text-primary-600" />
            Role Permission Matrix
          </h2>
          <p className="text-sm text-slate-500 mt-1">Configure base access levels for each role across all system modules.</p>
        </div>
        <div className="flex items-center gap-3">
          <select 
            value={selectedRole}
            onChange={(e) => handleRoleChange(e.target.value)}
            className="px-4 py-2 border border-slate-200 rounded-xl bg-slate-50 text-slate-700 font-semibold focus:ring-2 focus:ring-primary-500"
          >
            {store.roles.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
          <Button variant="primary" onClick={handleSave} disabled={isSaving} className="gap-2">
            {isSaving ? <span className="animate-spin text-lg">↻</span> : <Save size={16} />}
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto border border-slate-200 rounded-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="p-4 text-sm font-semibold text-slate-700 w-48 sticky left-0 bg-slate-50 border-r border-slate-200">Module</th>
              {ALL_ACTIONS.map(action => (
                <th key={action} className="p-4 text-xs font-semibold text-slate-500 text-center uppercase tracking-wider">{action}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {ALL_MODULES.map(module => {
              const modPerms = localPermissions.find(p => p.module === module)?.actions || [];
              
              return (
                <tr key={module} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-4 text-sm font-medium text-slate-800 sticky left-0 bg-white border-r border-slate-100 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                    {module}
                  </td>
                  {ALL_ACTIONS.map(action => {
                    const hasAccess = modPerms.includes(action);
                    return (
                      <td key={`${module}-${action}`} className="p-4 text-center">
                        <button 
                          onClick={() => togglePermission(module, action)}
                          className={cn(
                            "h-6 w-6 rounded flex items-center justify-center mx-auto transition-all",
                            hasAccess 
                              ? "bg-primary-100 text-primary-600 border border-primary-200" 
                              : "bg-slate-100 text-transparent border border-transparent hover:border-slate-300"
                          )}
                        >
                          {hasAccess && <Check size={14} strokeWidth={3} />}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
