import { useState } from 'react';
import { MoreVertical, Shield, Clock, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import { useAppStore } from '../../../store';
import type { User } from '../../../types';
import { Badge } from '../../ui/Badge';

interface UserTableProps {
  searchQuery: string;
  selectedRole: string;
  selectedStatus: string;
  onUserClick: (user: User) => void;
}

export function UserTable({ searchQuery, selectedRole, selectedStatus, onUserClick }: UserTableProps) {
  const store = useAppStore();
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());

  // Derive filtered users
  const filteredUsers = store.users.filter(user => {
    // We don't list patients in this admin view typically, or we can include them based on Role config
    if (user.role === 'PATIENT') return false; 
    
    const matchesSearch = 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.employeeId?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesRole = selectedRole === 'ALL' || user.role === selectedRole;
    const matchesStatus = selectedStatus === 'ALL' || user.status === selectedStatus;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const toggleSelectAll = () => {
    if (selectedUsers.size === filteredUsers.length) {
      setSelectedUsers(new Set());
    } else {
      setSelectedUsers(new Set(filteredUsers.map(u => u.id)));
    }
  };

  const toggleSelectUser = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const newSet = new Set(selectedUsers);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedUsers(newSet);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ACTIVE': return <Badge variant="success" className="gap-1 bg-success-50 text-success-700 border-success-200"><CheckCircle2 size={12}/> Active</Badge>;
      case 'SUSPENDED': return <Badge variant="danger" className="gap-1 bg-danger-50 text-danger-700 border-danger-200"><XCircle size={12}/> Suspended</Badge>;
      case 'INACTIVE': return <Badge variant="warning" className="gap-1 bg-warning-50 text-warning-700 border-warning-200"><AlertTriangle size={12}/> Inactive</Badge>;
      default: return <Badge variant="gray">{status}</Badge>;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      
      {/* Bulk Actions Bar (Shown when users are selected) */}
      {selectedUsers.size > 0 && (
        <div className="bg-primary-50 px-4 py-3 border-b border-primary-100 flex items-center justify-between animate-in fade-in slide-in-from-top-4">
          <span className="text-sm font-semibold text-primary-700">
            {selectedUsers.size} user{selectedUsers.size > 1 ? 's' : ''} selected
          </span>
          <div className="flex gap-2">
            <button className="text-xs font-semibold px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors">
              Change Role
            </button>
            <button className="text-xs font-semibold px-3 py-1.5 bg-white border border-danger-200 rounded-lg text-danger-700 hover:bg-danger-50 transition-colors">
              Suspend
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-200 text-slate-500 text-xs uppercase tracking-wider font-semibold">
              <th className="p-4 w-12 text-center">
                <input 
                  type="checkbox" 
                  checked={filteredUsers.length > 0 && selectedUsers.size === filteredUsers.length}
                  onChange={toggleSelectAll}
                  className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                />
              </th>
              <th className="p-4">User Details</th>
              <th className="p-4">Role & Dept</th>
              <th className="p-4">Access Info</th>
              <th className="p-4">Status</th>
              <th className="p-4 w-12"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-slate-500">
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <Shield className="h-8 w-8 text-slate-300" />
                    <p className="font-medium text-slate-600">No users found</p>
                    <p className="text-sm">Try adjusting your filters or search query.</p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredUsers.map(user => {
                const shift = store.shifts.find(s => s.id === user.shiftId);
                const hasTemporaryAccess = store.temporaryPermissions.some(tp => tp.userId === user.id && tp.status === 'ACTIVE');

                return (
                  <tr 
                    key={user.id} 
                    onClick={() => onUserClick(user)}
                    className="hover:bg-slate-50/80 cursor-pointer transition-colors group"
                  >
                    <td className="p-4 text-center" onClick={(e) => e.stopPropagation()}>
                      <input 
                        type="checkbox" 
                        checked={selectedUsers.has(user.id)}
                        onChange={(e) => toggleSelectUser(user.id, e as any)}
                        className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                      />
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold border border-slate-200 overflow-hidden shrink-0">
                          {user.avatarUrl ? (
                            <img src={user.avatarUrl} alt={user.name} className="h-full w-full object-cover" />
                          ) : (
                            user.name.charAt(0)
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 group-hover:text-primary-600 transition-colors">{user.name}</p>
                          <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                            <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-600">{user.employeeId || user.id}</span>
                            <span>{user.email}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div>
                        <p className="text-sm font-semibold text-slate-800 capitalize">{user.role.toLowerCase().replace('_', ' ')}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{user.designation || user.department || 'N/A'}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-1.5 text-xs text-slate-600">
                          <Clock size={14} className="opacity-70" />
                          <span>{shift?.name || 'No Shift Assigned'}</span>
                        </div>
                        {hasTemporaryAccess && (
                          <div className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider text-warning-600 bg-warning-50 px-2 py-0.5 rounded w-fit border border-warning-200">
                            Temp Access
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      {getStatusBadge(user.status)}
                    </td>
                    <td className="p-4">
                      <button 
                        onClick={(e) => { e.stopPropagation(); /* Menu Dropdown logic here */ }}
                        className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                      >
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
