import { AlertTriangle, ShieldAlert } from 'lucide-react';
import { useAppStore } from '../../../store';
import { Button } from '../../ui/Button';

// Define conflict rules
const CONFLICT_RULES = [
  {
    id: 'R1',
    name: 'Financial Segregation of Duties',
    description: 'A user cannot have both Billing APPROVE and Billing CREATE permissions.',
    check: (effectivePerms: any) => {
      const billing = effectivePerms['Billing'] || new Set();
      return billing.has('APPROVE') && billing.has('CREATE');
    }
  },
  {
    id: 'R2',
    name: 'Audit Integrity',
    description: 'A user cannot have both Audit Logs DELETE and Audit Logs MANAGE permissions.',
    check: (effectivePerms: any) => {
      const audit = effectivePerms['Audit Logs'] || new Set();
      return audit.has('DELETE') && audit.has('MANAGE');
    }
  }
];

export function PermissionConflictPanel() {
  const store = useAppStore();

  // Find users with conflicts
  const conflicts: { user: any, rules: any[] }[] = [];

  store.users.forEach(user => {
    if (user.status !== 'ACTIVE') return;
    
    // Compute effective perms
    const roleConfig = store.roles.find(r => r.name === user.role);
    const tempPerms = store.temporaryPermissions.filter(tp => tp.userId === user.id && tp.status === 'ACTIVE');
    
    const effectivePermissions: any = {};
    if (roleConfig) {
      roleConfig.basePermissions.forEach(p => {
        if (!effectivePermissions[p.module]) effectivePermissions[p.module] = new Set();
        p.actions.forEach(a => effectivePermissions[p.module].add(a));
      });
    }
    tempPerms.forEach(tp => {
      if (!effectivePermissions[tp.permission.module]) effectivePermissions[tp.permission.module] = new Set();
      tp.permission.actions.forEach(a => effectivePermissions[tp.permission.module].add(a));
    });

    const failedRules = CONFLICT_RULES.filter(rule => rule.check(effectivePermissions));
    if (failedRules.length > 0) {
      conflicts.push({ user, rules: failedRules });
    }
  });

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 p-6 shadow-sm h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <ShieldAlert className="text-danger-600" size={20} />
            Conflict Detector
          </h2>
          <p className="text-sm text-slate-500 mt-1">Automatically identifies excessive or conflicting access combinations.</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4">
        {conflicts.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-success-200 bg-success-50/50 rounded-xl">
            <div className="bg-success-100 p-3 rounded-full mb-3">
              <ShieldAlert size={24} className="text-success-600" />
            </div>
            <p className="text-success-800 font-bold">No Conflicts Detected</p>
            <p className="text-sm text-success-600 mt-1">All active user access configurations pass security policies.</p>
          </div>
        ) : (
          conflicts.map((conflict, idx) => (
            <div key={idx} className="p-4 bg-danger-50 border border-danger-200 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-danger-900">{conflict.user.name}</p>
                  <p className="text-xs text-danger-700">{conflict.user.role} | {conflict.user.email}</p>
                </div>
                <Button variant="outline" className="text-danger-700 border-danger-300 hover:bg-danger-100 px-3 py-1 text-xs">
                  Review Access
                </Button>
              </div>
              
              <div className="space-y-2">
                {conflict.rules.map(rule => (
                  <div key={rule.id} className="bg-white p-3 rounded-lg border border-danger-100">
                    <p className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                      <AlertTriangle size={14} className="text-warning-500"/> {rule.name}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">{rule.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
