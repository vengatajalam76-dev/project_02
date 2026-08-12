import { useState } from 'react';
import { X, User as UserIcon, Shield, Activity, Clock, Key, Edit } from 'lucide-react';
import { useAppStore } from '../../../store';
import type { User } from '../../../types';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { cn } from '../../../utils/cn';

interface UserProfileDrawerProps {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: () => void;
}

export function UserProfileDrawer({ user, isOpen, onClose, onEdit }: UserProfileDrawerProps) {
  const store = useAppStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'permissions' | 'activity' | 'sessions'>('overview');

  if (!isOpen || !user) return null;

  const roleConfig = store.roles.find(r => r.name === user.role);
  const shift = store.shifts.find(s => s.id === user.shiftId);
  const userSessions = store.sessions.filter(s => s.userId === user.id);
  const userTimeline = store.timeline.filter(t => t.staffId === user.id);
  const tempAccess = store.temporaryPermissions.filter(t => t.userId === user.id);

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 transition-opacity" onClick={onClose} />
      
      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-full max-w-xl bg-white shadow-2xl z-50 flex flex-col animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-white border border-slate-200 flex items-center justify-center overflow-hidden shadow-sm">
              {user.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.name} className="h-full w-full object-cover" />
              ) : (
                <UserIcon size={24} className="text-slate-400" />
              )}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">{user.name}</h2>
              <div className="flex items-center gap-2 text-sm text-slate-500 mt-0.5">
                <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-600">{user.employeeId || user.id}</span>
                <span>•</span>
                <span className="capitalize">{user.role.toLowerCase().replace('_', ' ')}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={onEdit} className="gap-2">
              <Edit size={14} /> Edit
            </Button>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 px-6 gap-6 shrink-0 bg-white">
          {[
            { id: 'overview', label: 'Overview', icon: <UserIcon size={16} /> },
            { id: 'permissions', label: 'Access & Permissions', icon: <Shield size={16} /> },
            { id: 'sessions', label: 'Active Sessions', icon: <Key size={16} /> },
            { id: 'activity', label: 'Activity Timeline', icon: <Activity size={16} /> },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "py-4 text-sm font-semibold flex items-center gap-2 border-b-2 transition-colors",
                activeTab === tab.id 
                  ? "border-primary-600 text-primary-600" 
                  : "border-transparent text-slate-500 hover:text-slate-700"
              )}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50">
          
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase mb-1">Email</p>
                  <p className="text-sm font-medium text-slate-900">{user.email}</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase mb-1">Phone</p>
                  <p className="text-sm font-medium text-slate-900">{user.phone || 'N/A'}</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase mb-1">Department</p>
                  <p className="text-sm font-medium text-slate-900">{user.department || 'N/A'}</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase mb-1">Designation</p>
                  <p className="text-sm font-medium text-slate-900">{user.designation || 'N/A'}</p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-4">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                  <Clock size={16} className="text-primary-600" /> Shift Information
                </h3>
                {shift ? (
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <div>
                      <p className="font-semibold text-slate-800">{shift.name}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{shift.days.join(', ')}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm font-semibold text-primary-700">{shift.startTime} - {shift.endTime}</p>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">No shift currently assigned.</p>
                )}
              </div>
            </div>
          )}

          {/* PERMISSIONS TAB */}
          {activeTab === 'permissions' && (
            <div className="space-y-6">
              <div className="bg-white p-5 rounded-xl border border-slate-200">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                    <Shield size={16} className="text-success-600" /> Base Role Permissions
                  </h3>
                  <Badge variant="gray">{user.role}</Badge>
                </div>
                {roleConfig ? (
                  <div className="space-y-3">
                    {roleConfig.basePermissions.map((perm, idx) => (
                      <div key={idx} className="flex flex-col gap-1.5 p-3 rounded-lg border border-slate-100 bg-slate-50">
                        <span className="text-sm font-semibold text-slate-800">{perm.module}</span>
                        <div className="flex gap-1.5 flex-wrap">
                          {perm.actions.map(a => (
                            <span key={a} className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 bg-white border border-slate-200 text-slate-600 rounded">
                              {a}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">Role configuration not found.</p>
                )}
              </div>

              {tempAccess.length > 0 && (
                <div className="bg-white p-5 rounded-xl border border-warning-200 bg-warning-50/30">
                  <h3 className="text-sm font-bold text-warning-900 uppercase tracking-wider mb-3">Temporary Access</h3>
                  <div className="space-y-3">
                    {tempAccess.map(t => (
                      <div key={t.id} className="p-3 bg-white border border-warning-200 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-sm font-semibold text-slate-800">{t.permission.module}</span>
                          <Badge variant={t.status === 'ACTIVE' ? 'warning' : 'gray'}>{t.status}</Badge>
                        </div>
                        <div className="flex gap-1.5 flex-wrap mb-2">
                          {t.permission.actions.map(a => (
                            <span key={a} className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 bg-warning-50 border border-warning-200 text-warning-700 rounded">
                              {a}
                            </span>
                          ))}
                        </div>
                        <p className="text-xs text-slate-500">Expires: {new Date(t.endDate).toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SESSIONS TAB */}
          {activeTab === 'sessions' && (
            <div className="space-y-4">
              {userSessions.length === 0 ? (
                <div className="text-center p-8 bg-white rounded-xl border border-slate-200">
                  <Key className="mx-auto h-8 w-8 text-slate-300 mb-2" />
                  <p className="text-sm text-slate-500">No session history found.</p>
                </div>
              ) : (
                userSessions.map(session => (
                  <div key={session.id} className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-slate-800 text-sm">{session.device}</p>
                        {session.status === 'ACTIVE' && <Badge variant="success" className="h-5">Active</Badge>}
                        {session.status === 'REVOKED' && <Badge variant="danger" className="h-5">Revoked</Badge>}
                      </div>
                      <p className="text-xs text-slate-500">IP: {session.ipAddress} • Logged in: {new Date(session.loginTime).toLocaleString()}</p>
                    </div>
                    {session.status === 'ACTIVE' && (
                      <Button variant="outline" className="text-danger-600 border-danger-200 hover:bg-danger-50 text-xs px-2 py-1"
                        onClick={() => store.revokeSession(session.id)}
                      >
                        Revoke
                      </Button>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {/* ACTIVITY TAB */}
          {activeTab === 'activity' && (
            <div className="space-y-4">
              {userTimeline.length === 0 ? (
                <div className="text-center p-8 bg-white rounded-xl border border-slate-200">
                  <Activity className="mx-auto h-8 w-8 text-slate-300 mb-2" />
                  <p className="text-sm text-slate-500">No recent activity.</p>
                </div>
              ) : (
                <div className="relative border-l-2 border-slate-200 ml-3 space-y-6 pb-4">
                  {userTimeline.map(event => (
                    <div key={event.id} className="relative pl-6">
                      <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-white border-2 border-primary-500"></div>
                      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                        <div className="flex justify-between items-start mb-1">
                          <p className="text-sm font-semibold text-slate-800">{event.action}</p>
                          <span className="text-xs text-slate-400">{new Date(event.timestamp).toLocaleString()}</span>
                        </div>
                        <p className="text-xs text-slate-500">Module: {event.department}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </>
  );
}
