import { Search, Download, Plus } from 'lucide-react';
import { Button } from '../../ui/Button';

interface UserFiltersProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedRole: string;
  setSelectedRole: (r: string) => void;
  selectedStatus: string;
  setSelectedStatus: (s: string) => void;
  onAddUser: () => void;
}

export function UserFilters({ 
  searchQuery, setSearchQuery, 
  selectedRole, setSelectedRole, 
  selectedStatus, setSelectedStatus,
  onAddUser
}: UserFiltersProps) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <div className="flex-1 relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          placeholder="Search by name, email, or employee ID..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white"
        />
      </div>

      <div className="flex flex-wrap md:flex-nowrap gap-3">
        <select 
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value)}
          className="px-3 py-2 border border-slate-200 rounded-xl bg-white text-slate-700 text-sm focus:ring-2 focus:ring-primary-500"
        >
          <option value="ALL">All Roles</option>
          <option value="ADMIN">Admin</option>
          <option value="DOCTOR">Doctor</option>
          <option value="NURSE">Nurse</option>
          <option value="RECEPTIONIST">Receptionist</option>
          <option value="PHARMACIST">Pharmacist</option>
          <option value="LAB_TECHNICIAN">Lab Technician</option>
        </select>

        <select 
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="px-3 py-2 border border-slate-200 rounded-xl bg-white text-slate-700 text-sm focus:ring-2 focus:ring-primary-500"
        >
          <option value="ALL">All Status</option>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
          <option value="SUSPENDED">Suspended</option>
        </select>

        <Button variant="outline" className="gap-2">
          <Download size={16} />
          <span className="hidden lg:inline">Export</span>
        </Button>

        <Button variant="primary" className="gap-2 shadow-md shadow-primary-600/20" onClick={onAddUser}>
          <Plus size={16} />
          <span>Add User</span>
        </Button>
      </div>
    </div>
  );
}
