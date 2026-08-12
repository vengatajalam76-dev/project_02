import { Key, LogOut, Clock, Globe } from 'lucide-react';
import { useAppStore } from '../../../store';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';

export function SessionManager() {
  const store = useAppStore();
  const activeSessions = store.sessions.filter(s => s.status === 'ACTIVE');

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 p-6 shadow-sm h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Key className="text-primary-600" size={20} />
            Active Sessions
          </h2>
          <p className="text-sm text-slate-500 mt-1">Monitor and manage active user logins across all devices.</p>
        </div>
        <Badge variant="primary">{activeSessions.length} Active</Badge>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2">
        {activeSessions.length === 0 ? (
          <div className="text-center p-8 border-2 border-dashed border-slate-200 rounded-xl">
            <Key className="mx-auto h-8 w-8 text-slate-300 mb-2" />
            <p className="text-slate-500 font-medium">No active sessions found</p>
          </div>
        ) : (
          activeSessions.map(session => {
            const user = store.users.find(u => u.id === session.userId);
            if (!user) return null;

            return (
              <div key={session.id} className="p-4 border border-slate-200 rounded-xl hover:border-slate-300 transition-colors bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 bg-white border border-slate-200 rounded-full flex items-center justify-center shrink-0">
                    <Globe size={18} className="text-slate-400" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{user.name}</p>
                    <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
                      <span>{session.device}</span>
                      <span>•</span>
                      <span>{session.ipAddress}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-1.5 uppercase font-bold tracking-wider">
                      <Clock size={10} /> Logged in {new Date(session.loginTime).toLocaleString()}
                    </div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => store.revokeSession(session.id)}
                  className="text-danger-600 border-danger-200 hover:bg-danger-50 hover:border-danger-300 gap-2 w-full sm:w-auto"
                >
                  <LogOut size={14} /> Revoke
                </Button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
