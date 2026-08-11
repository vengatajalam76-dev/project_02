import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { TestTube, Pill, ArrowRight, Receipt } from 'lucide-react';
import { cn } from '../../utils/cn';

interface PatientFlow {
  registered: number;
  checkedIn: number;
  waiting: number;
  consultation: number;
  laboratory: number;
  pharmacy: number;
  billing: number;
  completed: number;
}

interface MonitorsProps {
  labStats: { pending: number; collected: number; processing: number; completed: number; avgTime: number };
  pharmacyStats: { pending: number; processing: number; ready: number; dispensed: number; lowStock: number };
  billingStats: { pending: number; processing: number; completed: number; avgTime: number; revenue: number };
  patientFlow: PatientFlow;
}

export function PatientFlowMonitor({ patientFlow }: { patientFlow: PatientFlow }) {
  return (
    <Card className="col-span-1 lg:col-span-3">
      <CardHeader>
        <CardTitle>Patient Flow Monitor</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between overflow-x-auto pb-4 gap-2">
          <FlowStep label="Registered" count={patientFlow.registered} />
          <ArrowRight className="text-slate-300 shrink-0" size={16} />
          <FlowStep label="Checked-in" count={patientFlow.checkedIn} />
          <ArrowRight className="text-slate-300 shrink-0" size={16} />
          <FlowStep label="Waiting" count={patientFlow.waiting} active={patientFlow.waiting > 0} />
          <ArrowRight className="text-slate-300 shrink-0" size={16} />
          <FlowStep label="Consultation" count={patientFlow.consultation} active={patientFlow.consultation > 0} />
          <ArrowRight className="text-slate-300 shrink-0" size={16} />
          <FlowStep label="Laboratory" count={patientFlow.laboratory} />
          <ArrowRight className="text-slate-300 shrink-0" size={16} />
          <FlowStep label="Pharmacy" count={patientFlow.pharmacy} />
          <ArrowRight className="text-slate-300 shrink-0" size={16} />
          <FlowStep label="Billing" count={patientFlow.billing} />
          <ArrowRight className="text-slate-300 shrink-0" size={16} />
          <FlowStep label="Completed" count={patientFlow.completed} success />
        </div>
      </CardContent>
    </Card>
  );
}

export function LaboratoryMonitor({ labStats }: { labStats: MonitorsProps['labStats'] }) {
  return (
    <Card className="col-span-1 h-full flex flex-col">
      <CardHeader className="flex flex-row items-center gap-3 pb-3 border-b border-slate-100">
        <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
          <TestTube size={20} />
        </div>
        <CardTitle>Laboratory Monitor</CardTitle>
      </CardHeader>
      <CardContent className="p-5 flex-1 space-y-4 overflow-y-auto custom-scrollbar">
        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
          <span className="text-sm font-medium text-slate-600">Pending Requests</span>
          <span className="font-bold text-slate-800">{labStats.pending}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
          <span className="text-sm font-medium text-slate-600">Samples Collected</span>
          <span className="font-bold text-slate-800">{labStats.collected}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
          <span className="text-sm font-medium text-slate-600">Processing</span>
          <span className="font-bold text-warning-600">{labStats.processing}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
          <span className="text-sm font-medium text-slate-600">Completed Today</span>
          <span className="font-bold text-success-600">{labStats.completed}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl border-t border-slate-200 mt-2">
          <span className="text-sm font-semibold text-slate-600">Avg Processing Time</span>
          <span className="font-bold text-slate-800">{labStats.avgTime} min</span>
        </div>
      </CardContent>
    </Card>
  );
}

export function PharmacyMonitor({ pharmacyStats }: { pharmacyStats: MonitorsProps['pharmacyStats'] }) {
  return (
    <Card className="col-span-1 h-full flex flex-col">
      <CardHeader className="flex flex-row items-center gap-3 pb-3 border-b border-slate-100">
        <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
          <Pill size={20} />
        </div>
        <CardTitle>Pharmacy Monitor</CardTitle>
      </CardHeader>
      <CardContent className="p-5 flex-1 space-y-4 overflow-y-auto custom-scrollbar">
        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
          <span className="text-sm font-medium text-slate-600">Pending Prescriptions</span>
          <span className="font-bold text-slate-800">{pharmacyStats.pending}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
          <span className="text-sm font-medium text-slate-600">Processing</span>
          <span className="font-bold text-warning-600">{pharmacyStats.processing}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
          <span className="text-sm font-medium text-slate-600">Ready</span>
          <span className="font-bold text-primary-600">{pharmacyStats.ready}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
          <span className="text-sm font-medium text-slate-600">Dispensed</span>
          <span className="font-bold text-success-600">{pharmacyStats.dispensed}</span>
        </div>
        <div className={cn("flex justify-between items-center p-3 rounded-xl mt-2", pharmacyStats.lowStock > 0 ? "bg-danger-50" : "bg-slate-50")}>
          <span className={cn("text-sm font-semibold", pharmacyStats.lowStock > 0 ? "text-danger-700" : "text-slate-600")}>Low Stock Items</span>
          <span className={cn("font-bold", pharmacyStats.lowStock > 0 ? "text-danger-700" : "text-slate-800")}>{pharmacyStats.lowStock}</span>
        </div>
      </CardContent>
    </Card>
  );
}

export function BillingMonitor({ billingStats }: { billingStats: MonitorsProps['billingStats'] }) {
  return (
    <Card className="col-span-1 h-full flex flex-col">
      <CardHeader className="flex flex-row items-center gap-3 pb-3 border-b border-slate-100">
        <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
          <Receipt size={20} />
        </div>
        <CardTitle>Billing Monitor</CardTitle>
      </CardHeader>
      <CardContent className="p-5 flex-1 space-y-4 overflow-y-auto custom-scrollbar">
        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
          <span className="text-sm font-medium text-slate-600">Pending Invoices</span>
          <span className="font-bold text-slate-800">{billingStats.pending}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
          <span className="text-sm font-medium text-slate-600">Processing</span>
          <span className="font-bold text-warning-600">{billingStats.processing}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
          <span className="text-sm font-medium text-slate-600">Completed Today</span>
          <span className="font-bold text-success-600">{billingStats.completed}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
          <span className="text-sm font-semibold text-slate-600">Avg Time</span>
          <span className="font-bold text-slate-800">{billingStats.avgTime} min</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-success-50 rounded-xl mt-2 border border-success-100">
          <span className="text-sm font-semibold text-success-700">Today's Revenue</span>
          <span className="font-bold text-success-700">₹{billingStats.revenue.toLocaleString()}</span>
        </div>
      </CardContent>
    </Card>
  );
}

export function Monitors({ patientFlow }: { patientFlow: PatientFlow }) {
  return (
    <div className="mt-6">
      <PatientFlowMonitor patientFlow={patientFlow} />
    </div>
  );
}

function FlowStep({ label, count, active, success }: { label: string; count: number; active?: boolean; success?: boolean }) {
  return (
    <div className={cn(
      "flex flex-col items-center justify-center p-3 rounded-xl border min-w-[100px] shrink-0 transition-colors",
      active ? "bg-primary-50 border-primary-200" : success ? "bg-success-50 border-success-200" : "bg-white border-slate-100"
    )}>
      <span className={cn("text-xl font-bold", active ? "text-primary-700" : success ? "text-success-700" : "text-slate-700")}>
        {count}
      </span>
      <span className={cn("text-[10px] uppercase font-semibold mt-1", active ? "text-primary-600" : success ? "text-success-600" : "text-slate-500")}>
        {label}
      </span>
    </div>
  );
}
