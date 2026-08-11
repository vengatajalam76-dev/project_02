import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { X } from 'lucide-react';
import { cn } from '../../utils/cn';

interface PendingActionDetail {
  id: string;
  title: string;
  subtitle: string;
}

interface PendingActionItem {
  id: string;
  label: string;
  count: number;
  icon: React.ReactNode;
  urgent?: boolean;
  details?: PendingActionDetail[];
}

interface PendingActionsSummaryProps {
  actions: PendingActionItem[];
}

export function PendingActionsSummary({ actions }: PendingActionsSummaryProps) {
  const [selectedAction, setSelectedAction] = useState<PendingActionItem | null>(null);

  return (
    <>
      <Card className="col-span-1">
        <CardHeader className="pb-3 border-b border-slate-100">
          <CardTitle>Pending Actions</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-slate-100">
            {actions.map((action) => (
              <div 
                key={action.id} 
                className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors cursor-pointer group"
                onClick={() => {
                  if (action.details) {
                    setSelectedAction(action);
                  }
                }}
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "p-2 rounded-lg transition-colors", 
                    action.urgent ? "bg-danger-50 text-danger-600 group-hover:bg-danger-100" : "bg-slate-100 text-slate-600 group-hover:bg-slate-200"
                  )}>
                    {action.icon}
                  </div>
                  <span className="text-sm font-semibold text-slate-700 group-hover:text-slate-900 transition-colors">
                    {action.label}
                  </span>
                </div>
                <div className={cn(
                  "px-2.5 py-1 rounded-full text-xs font-bold transition-all",
                  action.count > 0 
                    ? action.urgent 
                      ? "bg-danger-500 text-white shadow-sm shadow-danger-200" 
                      : "bg-primary-100 text-primary-700"
                    : "bg-slate-100 text-slate-500"
                )}>
                  {action.count}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Pop-up Drawer/Modal */}
      {selectedAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setSelectedAction(null)} />
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl flex flex-col max-h-[80vh] overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "p-3 rounded-xl",
                  selectedAction.urgent ? "bg-danger-50 text-danger-600" : "bg-primary-50 text-primary-600"
                )}>
                  {selectedAction.icon}
                </div>
                <div>
                  <h2 className="text-xl font-bold tracking-tight">{selectedAction.label} Details</h2>
                  <p className="text-xs font-medium text-slate-500">
                    {selectedAction.count} items require your attention
                  </p>
                </div>
              </div>
              <button onClick={() => setSelectedAction(null)} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-0 flex-1 overflow-y-auto bg-slate-50/50">
              <div className="divide-y divide-slate-100">
                {!selectedAction.details || selectedAction.details.length === 0 ? (
                  <div className="p-8 flex flex-col items-center justify-center text-slate-400">
                    <p className="text-sm font-medium">No pending items.</p>
                  </div>
                ) : (
                  selectedAction.details.map((detail) => (
                    <div key={detail.id} className="p-4 hover:bg-white transition-colors flex justify-between items-center group cursor-pointer">
                      <div>
                        <p className="font-semibold text-sm text-slate-800 group-hover:text-primary-600 transition-colors">{detail.title}</p>
                        <p className="text-xs text-slate-500 mt-1">{detail.subtitle}</p>
                      </div>
                      <Button variant="outline" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        View
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </div>
            <div className="p-4 border-t border-slate-100 bg-white">
              <Button className="w-full justify-center" variant={selectedAction.urgent ? "danger" : "primary"} onClick={() => setSelectedAction(null)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
