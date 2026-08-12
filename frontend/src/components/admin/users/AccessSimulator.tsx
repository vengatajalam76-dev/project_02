import { useState } from 'react';
import { ShieldAlert, Play, CheckCircle2, Clock } from 'lucide-react';
import { useAppStore } from '../../../store';
import type { AppModule, PermissionType } from '../../../types';
import { cn } from '../../../utils/cn';

export function AccessSimulator() {
  const store = useAppStore();
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  
  const selectedUser = store.users.find(u => u.id === selectedUserId);
  const roleConfig = store.roles.find(r => r.name === selectedUser?.role);
  const temporaryPermissions = store.temporaryPermissions.filter(tp => tp.userId === selectedUserId && tp.status === 'ACTIVE');

  // Compute effective permissions
  const effectivePermissions: Record<AppModule, Set<PermissionType>> = {} as any;
  
  if (roleConfig) {
    roleConfig.basePermissions.forEach(p => {
      if (!effectivePermissions[p.module]) effectivePermissions[p.module] = new Set();
      p.actions.forEach(a => effectivePermissions[p.module].add(a));
    });
  }

  temporaryPermissions.forEach(tp => {
    if (!effectivePermissions[tp.permission.module]) effectivePermissions[tp.permission.module] = new Set();
    tp.permission.actions.forEach(a => effectivePermissions[tp.permission.module].add(a));
  });

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 p-6 shadow-sm h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Play className="text-primary-600" size={20} />
            Access Simulator
          </h2>
          <p className="text-sm text-slate-500 mt-1">Preview effective permissions for a specific user.</p>
        </div>
      </div>

      <div className="mb-6 space-y-2">
        <label className="text-sm font-semibold text-slate-700">Select User to Simulate</label>
        <select 
          value={selectedUserId}
          onChange={(e) => setSelectedUserId(e.target.value)}
          className="w-full px-4 py-2 border border-slate-200 rounded-xl bg-slate-50 text-slate-700 focus:ring-2 focus:ring-primary-500"
        >
          <option value="">-- Choose a user --</option>
          {store.users.map(u => <option key={u.id} value={u.id}>{u.name} ({u.role})</option>)}
        </select>
      </div>

      {!selectedUser ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-slate-200 rounded-xl">
          <ShieldAlert size={32} className="text-slate-300 mb-3" />
          <p className="text-slate-500 font-medium">Select a user to begin simulation</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          
          <div className="flex items-center gap-3 p-4 bg-primary-50 border border-primary-100 rounded-xl">
            <div className="bg-white p-2 rounded-lg"><CheckCircle2 className="text-success-600" size={20}/></div>
            <div>
              <p className="text-sm font-bold text-primary-900">Simulation Active for {selectedUser.name}</p>
              <p className="text-xs text-primary-700">Role: {selectedUser.role} | Status: {selectedUser.status}</p>
            </div>
          </div>

          <div className="space-y-3">
            {Object.keys(effectivePermissions).map((module) => {
              const actions = Array.from(effectivePermissions[module as AppModule]);
              const tempPerms = temporaryPermissions.filter(t => t.permission.module === module);
              
              return (
                <div key={module} className="p-4 border border-slate-200 rounded-xl bg-white shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-slate-800">{module}</h4>
                    {tempPerms.length > 0 && <span className="flex items-center gap-1 text-[10px] bg-warning-50 text-warning-700 px-2 py-0.5 rounded border border-warning-200 font-bold uppercase"><Clock size={10}/> Includes Temp Access</span>}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {actions.map(action => {
                      const isTemp = tempPerms.some(t => t.permission.actions.includes(action));
                      return (
                        <span key={action} className={cn(
                          "text-xs px-2 py-1 rounded-md font-semibold border",
                          isTemp 
                            ? "bg-warning-50 border-warning-200 text-warning-700" 
                            : "bg-success-50 border-success-200 text-success-700"
                        )}>
                          ✓ {action}
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {Object.keys(effectivePermissions).length === 0 && (
              <div className="text-center p-4 bg-slate-50 rounded-xl border border-slate-200 text-slate-500 text-sm">
                This user has no permissions assigned.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
