import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Users, User as UserIcon, Calendar, Activity, 
  Settings, FileText, ClipboardList, 
  DollarSign, Pill, TestTube,
  ShieldAlert, UserPlus, Database
} from 'lucide-react';
import { useAppStore } from '../store';
import { cn } from '../utils/cn';
import { type Role } from '../types';

interface NavItem {
  label: string;
  path: string;
  icon: React.ElementType;
}

const roleNavigation: Record<Role, NavItem[]> = {
  ADMIN: [
    { label: 'Command Center', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Users', path: '/admin/users', icon: ShieldAlert },
    { label: 'Patients', path: '/admin/patients', icon: Users },
    { label: 'Audit Logs', path: '/admin/audit-logs', icon: Database },
    { label: 'Settings', path: '/admin/settings', icon: Settings },
  ],
  DOCTOR: [
    { label: 'Dashboard', path: '/doctor/dashboard', icon: LayoutDashboard },
    { label: 'Smart Queue', path: '/doctor/queue', icon: Users },
    { label: 'Consultations', path: '/doctor/consultation', icon: Activity },
    { label: 'Prescriptions', path: '/doctor/prescriptions', icon: Pill },
    { label: 'Lab Requests', path: '/doctor/lab-requests', icon: TestTube },
  ],
  NURSE: [
    { label: 'Dashboard', path: '/nurse/dashboard', icon: LayoutDashboard },
    { label: 'Assigned Patients', path: '/nurse/assigned-patients', icon: Users },
    { label: 'Rounds & Vitals', path: '/nurse/rounds', icon: Activity },
    { label: 'Tasks', path: '/nurse/tasks', icon: ClipboardList },
  ],
  RECEPTIONIST: [
    { label: 'Dashboard', path: '/reception/dashboard', icon: LayoutDashboard },
    { label: 'Register Patient', path: '/reception/patients', icon: UserPlus },
    { label: 'Appointments', path: '/reception/appointments', icon: Calendar },
    { label: 'Billing', path: '/reception/billing', icon: DollarSign },
  ],
  PHARMACIST: [
    { label: 'Dashboard', path: '/pharmacy/dashboard', icon: LayoutDashboard },
    { label: 'Prescriptions', path: '/pharmacy/prescriptions', icon: Pill },
    { label: 'Inventory', path: '/pharmacy/inventory', icon: Database },
  ],
  LAB_TECHNICIAN: [
    { label: 'Dashboard', path: '/lab/dashboard', icon: LayoutDashboard },
    { label: 'Requests', path: '/lab/requests', icon: FileText },
    { label: 'Tests', path: '/lab/tests', icon: TestTube },
  ],
  PATIENT: [
    { label: 'Dashboard', path: '/patient/dashboard', icon: LayoutDashboard },
    { label: 'Appointments', path: '/patient/appointments', icon: Calendar },
    { label: 'Medical Records', path: '/patient/medical-records', icon: FileText },
    { label: 'Prescriptions', path: '/patient/prescriptions', icon: Pill },
  ]
};

export function Sidebar() {
  const { sidebarCollapsed, currentUser } = useAppStore();

  if (!currentUser) return null;

  const navItems = roleNavigation[currentUser.role] || [];

  return (
    <aside
      className={cn(
        "bg-primary-900 text-white flex flex-col transition-all duration-300 relative z-20 shadow-xl border-r border-primary-800",
        sidebarCollapsed ? "w-20" : "w-64"
      )}
    >
      <div className="h-16 flex items-center justify-center border-b border-white/10 px-4">
        <Activity className={cn("text-secondary-500", sidebarCollapsed ? "h-8 w-8" : "h-6 w-6 mr-3")} />
        {!sidebarCollapsed && <span className="font-bold text-lg tracking-wide text-white">SMARTCARE</span>}
      </div>

      <nav className="flex-1 overflow-y-auto py-6 px-3 flex flex-col gap-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            title={sidebarCollapsed ? item.label : undefined}
            className={({ isActive }) => cn(
              "flex items-center px-3 py-3 rounded-xl transition-all group relative",
              isActive 
                ? "bg-white/10 text-white shadow-inner-soft backdrop-blur-sm" 
                : "text-primary-100 hover:bg-white/5 hover:text-white"
            )}
          >
            <item.icon className={cn("flex-shrink-0 transition-transform group-hover:scale-110", sidebarCollapsed ? "h-6 w-6 mx-auto" : "h-5 w-5 mr-3")} />
            {!sidebarCollapsed && <span className="font-medium text-sm">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <div className={cn(
          "flex items-center bg-white/5 backdrop-blur-sm border border-white/10 p-3 rounded-xl hover:bg-white/10 transition-colors cursor-pointer",
          sidebarCollapsed ? "justify-center" : "gap-3"
        )}>
          <div className="h-8 w-8 bg-secondary-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-soft">
            <UserIcon size={16} className="text-white" />
          </div>
          {!sidebarCollapsed && (
            <div className="flex flex-col truncate">
              <span className="text-sm font-semibold truncate text-white">{currentUser.name}</span>
              <span className="text-xs text-primary-200 capitalize">{currentUser.role.toLowerCase().replace('_', ' ')}</span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
