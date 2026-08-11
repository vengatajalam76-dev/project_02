import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import type { TimelineEvent } from '../../types';
import { Clock, Activity, Calendar, FileText, Pill, DollarSign, UserPlus } from 'lucide-react';
import { cn } from '../../utils/cn';

interface ActivityFeedProps {
  events: TimelineEvent[];
}

export function ActivityFeed({ events }: ActivityFeedProps) {
  // Sort events by newest first
  const sortedEvents = [...events].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const getEventIcon = (type: TimelineEvent['type']) => {
    switch (type) {
      case 'Clinical': return <Activity size={16} className="text-primary-600" />;
      case 'Appointments': return <Calendar size={16} className="text-secondary-600" />;
      case 'Lab': return <FileText size={16} className="text-amber-600" />;
      case 'Pharmacy': return <Pill size={16} className="text-purple-600" />;
      case 'Billing': return <DollarSign size={16} className="text-emerald-600" />;
      case 'Nursing': return <UserPlus size={16} className="text-indigo-600" />;
      default: return <Clock size={16} className="text-slate-600" />;
    }
  };

  const getEventBg = (type: TimelineEvent['type']) => {
    switch (type) {
      case 'Clinical': return 'bg-primary-50';
      case 'Appointments': return 'bg-secondary-50';
      case 'Lab': return 'bg-amber-50';
      case 'Pharmacy': return 'bg-purple-50';
      case 'Billing': return 'bg-emerald-50';
      case 'Nursing': return 'bg-indigo-50';
      default: return 'bg-slate-50';
    }
  };

  return (
    <Card className="col-span-1 h-full max-h-[500px] flex flex-col">
      <CardHeader className="pb-3 border-b border-slate-100">
        <CardTitle>Live Activity Feed</CardTitle>
      </CardHeader>
      <CardContent className="p-0 overflow-y-auto flex-1 custom-scrollbar">
        {sortedEvents.length === 0 ? (
          <div className="flex items-center justify-center h-full text-slate-400 p-6">
            No recent activity.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {sortedEvents.slice(0, 50).map((event) => (
              <div key={event.id} className="p-4 flex gap-4 hover:bg-slate-50/50 transition-colors group">
                <div className={cn("mt-0.5 h-8 w-8 rounded-full flex items-center justify-center shrink-0", getEventBg(event.type))}>
                  {getEventIcon(event.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">
                    {event.action}
                  </p>
                  <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                    <span>{new Date(event.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    <span>•</span>
                    <span className="truncate">{event.department}</span>
                    {event.referenceId && (
                      <>
                        <span>•</span>
                        <span className="font-mono text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-600">
                          {event.referenceId}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
