import { useState } from 'react';
import { UserKPIs } from '../../components/admin/users/UserKPIs';
import { UserFilters } from '../../components/admin/users/UserFilters';
import { UserTable } from '../../components/admin/users/UserTable';
import { AddUserModal } from '../../components/admin/users/AddUserModal';
import { EditUserModal } from '../../components/admin/users/EditUserModal';
import { UserProfileDrawer } from '../../components/admin/users/UserProfileDrawer';
import { PermissionMatrix } from '../../components/admin/users/PermissionMatrix';
import { AccessSimulator } from '../../components/admin/users/AccessSimulator';
import { PermissionConflictPanel } from '../../components/admin/users/PermissionConflictPanel';
import { SessionManager } from '../../components/admin/users/SessionManager';
import { TemporaryAccessModal } from '../../components/admin/users/TemporaryAccessModal';
import type { User } from '../../types';

export function UsersDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('ALL');
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  
  const [selectedUserForProfile, setSelectedUserForProfile] = useState<User | null>(null);
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [isEditUserModalOpen, setIsEditUserModalOpen] = useState(false);
  const [isTempAccessModalOpen, setIsTempAccessModalOpen] = useState(false);
  
  const [activeTab, setActiveTab] = useState<'directory' | 'simulator' | 'matrix' | 'sessions'>('directory');

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Access Management</h1>
          <p className="text-slate-500 mt-1">Manage system users, roles, permissions, and security policies.</p>
        </div>
      </div>

      {/* Sub-Topics Navigation */}
      <div className="flex border-b border-slate-200">
        {[
          { id: 'directory', label: 'User Directory' },
          { id: 'simulator', label: 'Access Simulator' },
          { id: 'matrix', label: 'Permission Matrix' },
          { id: 'sessions', label: 'Active Sessions' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`py-3 px-6 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === tab.id 
                ? 'border-primary-600 text-primary-600' 
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'directory' && (
          <div className="space-y-8 animate-in fade-in">
            <UserKPIs />
            <div className="bg-white/50 border border-slate-200/60 rounded-3xl p-6 shadow-sm">
              <UserFilters 
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedRole={selectedRole}
                setSelectedRole={setSelectedRole}
                selectedStatus={selectedStatus}
                setSelectedStatus={setSelectedStatus}
                onAddUser={() => setIsAddUserModalOpen(true)}
              />
              <UserTable 
                searchQuery={searchQuery}
                selectedRole={selectedRole}
                selectedStatus={selectedStatus}
                onUserClick={(user) => setSelectedUserForProfile(user)}
              />
            </div>
          </div>
        )}

        {activeTab === 'simulator' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in">
            <PermissionConflictPanel />
            <AccessSimulator />
          </div>
        )}

        {activeTab === 'matrix' && (
          <div className="animate-in fade-in">
            <PermissionMatrix />
          </div>
        )}

        {activeTab === 'sessions' && (
          <div className="space-y-6 animate-in fade-in">
            <div className="max-w-3xl">
              <SessionManager />
            </div>
            <div className="flex justify-start">
              <button 
                onClick={() => setIsTempAccessModalOpen(true)}
                className="text-sm font-semibold text-warning-700 bg-warning-50 px-4 py-2 rounded-xl border border-warning-200 hover:bg-warning-100 transition-colors"
              >
                Grant Temporary Access
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modals and Drawers */}
      <AddUserModal 
        isOpen={isAddUserModalOpen} 
        onClose={() => setIsAddUserModalOpen(false)} 
      />
      
      <EditUserModal
        user={selectedUserForProfile}
        isOpen={isEditUserModalOpen}
        onClose={() => setIsEditUserModalOpen(false)}
      />

      <UserProfileDrawer
        user={selectedUserForProfile}
        isOpen={!!selectedUserForProfile && !isEditUserModalOpen}
        onClose={() => setSelectedUserForProfile(null)}
        onEdit={() => setIsEditUserModalOpen(true)}
      />

      <TemporaryAccessModal
        isOpen={isTempAccessModalOpen}
        onClose={() => setIsTempAccessModalOpen(false)}
      />
    </div>
  );
}
