import { useMemo, useState } from 'react';
import { useAppStore } from '../../../store';
import { History, Search, FileText } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '../../../utils/cn';

export function ChangeHistory() {
  const { auditLogs } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');

  const configLogs = useMemo(() => {
    return auditLogs
      .filter(log => log.module === 'Settings')
      .filter(log => log.action.toLowerCase().includes(searchTerm.toLowerCase()) || (log.actorName && log.actorName.toLowerCase().includes(searchTerm.toLowerCase())))
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [auditLogs, searchTerm]);

  return (
    <div className="p-6 space-y-6 animate-in fade-in duration-500">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <History size={18} className="text-primary-600" />
          Configuration Change Log
        </h3>
        <div className="relative w-full md:w-64 shrink-0">
          <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search changes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm"
          />
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold">
              <tr>
                <th className="px-4 py-3">Timestamp</th>
                <th className="px-4 py-3">Administrator</th>
                <th className="px-4 py-3">Setting Changed</th>
                <th className="px-4 py-3 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {configLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3 text-slate-600 font-mono text-xs">
                    {format(new Date(log.timestamp), 'MMM d, yyyy HH:mm:ss')}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="font-bold text-slate-900">{log.actorName || 'System'}</div>
                      <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded uppercase tracking-wider">{log.actorRole || 'ADMIN'}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-primary-700">{log.action}</div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="text-xs font-bold text-slate-500 hover:text-primary-600 bg-slate-100 hover:bg-primary-50 px-3 py-1.5 rounded transition-colors inline-flex items-center gap-1.5">
                      <FileText size={14} /> View
                    </button>
                  </td>
                </tr>
              ))}
              {configLogs.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-500">
                    <History size={32} className="mx-auto mb-3 opacity-20" />
                    No configuration changes found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
