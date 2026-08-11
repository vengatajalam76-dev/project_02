import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';

type DeptStatus = 'Normal' | 'Moderate' | 'Bottleneck';
type DeptData = {
  name: string;
  icon: React.ReactNode;
  pending: number;
  processing: number;
  completed: number;
  avgTime: number; // in mins
  threshold: number; // pending threshold for bottleneck
};

interface LiveWorkflowProps {
  workflowData: {
    reception: DeptData;
    doctor: DeptData;
    laboratory: DeptData;
    pharmacy: DeptData;
    billing: DeptData;
  };
}

export function LiveWorkflow({ workflowData }: LiveWorkflowProps) {
  const [selectedDept, setSelectedDept] = useState<DeptData | null>(null);

  const getStatus = (dept: DeptData): DeptStatus => {
    if (dept.pending >= dept.threshold) return 'Bottleneck';
    if (dept.pending >= Math.floor(dept.threshold * 0.6)) return 'Moderate';
    return 'Normal';
  };

  const depts = [
    workflowData.reception,
    workflowData.doctor,
    workflowData.laboratory,
    workflowData.pharmacy,
    workflowData.billing,
  ];

  return (
    <>
      <Card className="col-span-1 lg:col-span-2 xl:col-span-3 h-full">
        <CardHeader>
          <CardTitle>Live Hospital Workflow</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row items-center justify-between w-full py-4 px-2 overflow-hidden gap-y-4">
            {depts.map((dept, idx) => {
              const status = getStatus(dept);
              return (
                <div key={dept.name} className="flex items-center flex-1 w-full min-w-0">
                  <WorkflowNode 
                    dept={dept}
                    status={status}
                    onClick={() => setSelectedDept(dept)}
                  />
                  {idx < depts.length - 1 && (
                    <div className="hidden md:flex shrink-0 items-center justify-center w-8 lg:w-10">
                      <ArrowRight className="text-slate-300" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Drawer */}
      {selectedDept && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-sm" onClick={() => setSelectedDept(null)} />
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right-8 duration-300">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-slate-100 rounded-xl text-slate-700">
                  {selectedDept.icon}
                </div>
                <div>
                  <h2 className="text-xl font-bold uppercase tracking-tight">{selectedDept.name} OPERATIONS</h2>
                  <p className={cn("text-xs font-bold uppercase", getStatus(selectedDept) === 'Bottleneck' ? 'text-danger-600' : getStatus(selectedDept) === 'Moderate' ? 'text-warning-600' : 'text-success-600')}>
                    Status: {getStatus(selectedDept)}
                  </p>
                </div>
              </div>
              <button onClick={() => setSelectedDept(null)} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 flex-1 overflow-y-auto space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-sm font-semibold text-slate-500 mb-1">Pending</p>
                  <p className="text-2xl font-bold text-slate-800">{selectedDept.pending}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-sm font-semibold text-slate-500 mb-1">Processing</p>
                  <p className="text-2xl font-bold text-slate-800">{selectedDept.processing}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-sm font-semibold text-slate-500 mb-1">Completed Today</p>
                  <p className="text-2xl font-bold text-slate-800">{selectedDept.completed}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-sm font-semibold text-slate-500 mb-1">Avg Processing</p>
                  <p className="text-2xl font-bold text-slate-800">{selectedDept.avgTime} <span className="text-sm">min</span></p>
                </div>
              </div>

              {getStatus(selectedDept) === 'Bottleneck' && (
                <div className="p-4 bg-danger-50 text-danger-700 rounded-xl border border-danger-100">
                  <p className="font-bold text-sm">🔴 BOTTLENECK DETECTED</p>
                  <p className="text-sm mt-1">{selectedDept.name} queue is above the normal threshold ({selectedDept.threshold}).</p>
                </div>
              )}

              <Button className="w-full justify-center" variant="primary">VIEW {selectedDept.name.toUpperCase()}</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function WorkflowNode({ dept, status, onClick }: { dept: DeptData, status: DeptStatus, onClick: () => void }) {
  const getColors = () => {
    switch(status) {
      case 'Bottleneck': return 'bg-danger-50 border-danger-200 text-danger-700 hover:bg-danger-100';
      case 'Moderate': return 'bg-warning-50 border-warning-200 text-warning-700 hover:bg-warning-100';
      default: return 'bg-success-50 border-success-200 text-success-700 hover:bg-success-100';
    }
  };

  const getIndicatorColor = () => {
    switch(status) {
      case 'Bottleneck': return 'bg-danger-500 animate-pulse';
      case 'Moderate': return 'bg-warning-500';
      default: return 'bg-success-500';
    }
  };

  return (
    <button 
      onClick={onClick}
      className={cn("flex flex-col items-center justify-center p-3 rounded-2xl border w-full relative transition-all cursor-pointer overflow-hidden", getColors())}
    >
      <div className="absolute top-2 right-2 flex items-center gap-1.5">
        <span className={cn("h-2.5 w-2.5 rounded-full shadow-sm", getIndicatorColor())} />
      </div>
      <div className="mb-2 opacity-80">{dept.icon}</div>
      <p className="font-bold text-sm">{dept.name}</p>
      <p className="text-xs mt-1 font-medium opacity-80">
        {dept.pending} pending
      </p>
    </button>
  );
}
