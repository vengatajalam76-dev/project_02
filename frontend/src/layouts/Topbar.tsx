import { Menu, Search, Bell, User as UserIcon, LogOut } from 'lucide-react';
import { useAppStore } from '../store';
import { useNavigate } from 'react-router-dom';

export function Topbar() {
  const { toggleSidebar, currentUser, logout, notifications, emergencyCases, startEmergencyMode } = useAppStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const activeEmergencies = emergencyCases.filter(e => e.status === 'Active').length;

  return (
    <header className="h-16 border-b border-slate-200/50 glass-panel shadow-sm flex items-center justify-between px-4 z-10 sticky top-0">
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="p-2 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors">
          <Menu size={20} />
        </button>
        
        {/* Search */}
        <div className="hidden md:flex items-center bg-white border border-slate-200 rounded-xl px-3 py-2 w-64 focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-primary-500 transition-all shadow-inner-soft">
          <Search size={16} className="text-slate-400 mr-2" />
          <input 
            type="text" 
            placeholder="Global search..." 
            className="bg-transparent border-none outline-none text-sm w-full"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {activeEmergencies > 0 && (
          <div className="hidden md:flex items-center bg-red-100 text-red-700 px-3 py-1.5 rounded-full text-xs font-bold animate-pulse cursor-pointer">
            {activeEmergencies} ACTIVE EMERGENCY
          </div>
        )}

        {currentUser?.role === 'ADMIN' && (
          <button 
            onClick={() => {
              if (window.confirm("Activate Emergency Workflow? This will notify all departments immediately.")) {
                startEmergencyMode();
              }
            }}
            className="hidden md:flex items-center bg-danger-500 hover:bg-danger-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-soft hover:shadow-soft-md"
          >
            TRIGGER EMERGENCY
          </button>
        )}

        <button className="relative p-2 hover:bg-slate-100 rounded-full text-slate-600 transition-colors">
          <Bell size={20} />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 h-4 w-4 bg-danger text-white text-[10px] flex items-center justify-center rounded-full font-bold">
              {unreadCount}
            </span>
          )}
        </button>

        <div className="h-8 w-[1px] bg-slate-200 mx-1"></div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-sm font-semibold text-slate-800 leading-tight">{currentUser?.name}</span>
            <span className="text-xs text-slate-500 font-medium">{currentUser?.role.replace('_', ' ')}</span>
          </div>
          <div className="h-10 w-10 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center border border-primary-100 shadow-sm">
            {currentUser?.avatarUrl ? (
              <img src={currentUser.avatarUrl} alt={currentUser.name} className="h-full w-full rounded-full object-cover" />
            ) : (
              <UserIcon size={18} />
            )}
          </div>
          <button onClick={handleLogout} className="p-2 text-slate-400 hover:text-danger-500 hover:bg-danger-50 rounded-lg transition-colors ml-1" title="Logout">
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
