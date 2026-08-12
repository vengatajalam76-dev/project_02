import { useState, useEffect } from 'react';
import { Activity, Server, Database, Shield, Bell, RefreshCw } from 'lucide-react';
import type { SystemHealthStatus } from '../../../types/settings';
import { cn } from '../../../utils/cn';
import { format } from 'date-fns';

export function SystemHealth() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [services, setServices] = useState<SystemHealthStatus[]>([
    { service: 'Authentication Service', status: 'CONNECTED', latency: 45, lastChecked: new Date().toISOString() },
    { service: 'Database Main Cluster', status: 'CONNECTED', latency: 12, lastChecked: new Date().toISOString() },
    { service: 'Audit Logging Engine', status: 'CONNECTED', latency: 8, lastChecked: new Date().toISOString() },
    { service: 'Notification Dispatcher', status: 'DEGRADED', latency: 1205, lastChecked: new Date().toISOString() },
    { service: 'External Billing API', status: 'NOT_CONFIGURED', lastChecked: new Date().toISOString() },
    { service: 'Automated Backup System', status: 'CONNECTED', latency: 156, lastChecked: new Date().toISOString() },
  ]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setServices(prev => prev.map(s => ({
        ...s,
        lastChecked: new Date().toISOString(),
        latency: s.status === 'CONNECTED' ? Math.floor(Math.random() * 50) + 10 : s.latency
      })));
      setIsRefreshing(false);
    }, 1500);
  };

  const getStatusIcon = (status: SystemHealthStatus['status']) => {
    switch (status) {
      case 'CONNECTED': return <Activity className="text-emerald-500" size={16} />;
      case 'DEGRADED': return <Activity className="text-amber-500" size={16} />;
      case 'OFFLINE': return <Activity className="text-rose-500" size={16} />;
      case 'NOT_CONFIGURED': return <Activity className="text-slate-400" size={16} />;
    }
  };

  const getStatusBadge = (status: SystemHealthStatus['status']) => {
    switch (status) {
      case 'CONNECTED': return 'bg-emerald-50 border-emerald-200 text-emerald-700';
      case 'DEGRADED': return 'bg-amber-50 border-amber-200 text-amber-700';
      case 'OFFLINE': return 'bg-rose-50 border-rose-200 text-rose-700';
      case 'NOT_CONFIGURED': return 'bg-slate-50 border-slate-200 text-slate-500';
    }
  };

  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-500">
      
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <Server size={18} className="text-primary-600" />
          System & Service Health
        </h3>
        <button 
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="px-3 py-1.5 text-xs font-bold bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 flex items-center gap-2 disabled:opacity-50"
        >
          <RefreshCw size={14} className={isRefreshing ? 'animate-spin' : ''} />
          {isRefreshing ? 'Checking Services...' : 'Refresh Status'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {services.map(service => (
          <div key={service.service} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="font-bold text-slate-800">{service.service}</div>
              {getStatusIcon(service.status)}
            </div>
            
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
              <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold border uppercase tracking-wider", getStatusBadge(service.status))}>
                {service.status.replace('_', ' ')}
              </span>
              
              <div className="flex flex-col items-end">
                {service.latency !== undefined && service.status !== 'NOT_CONFIGURED' && (
                  <span className="text-xs font-mono font-bold text-slate-500">{service.latency}ms latency</span>
                )}
                <span className="text-[10px] text-slate-400 font-medium">Updated: {format(new Date(service.lastChecked), 'HH:mm:ss')}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
