import { useState, useMemo } from 'react';
import { useAppStore } from '../../store';
import { Badge } from '../../components/ui/Badge';
import { ShieldAlert, Filter, Shield, TestTube, Pill, Receipt, CalendarClock, Users, Stethoscope, AlertTriangle, UserPlus } from 'lucide-react';
import { cn } from '../../utils/cn';

import { filterByDate } from '../../utils/dashboardUtils';
import type { DateFilter } from '../../utils/dashboardUtils';
import { KPIGrid } from '../../components/dashboard/KPIGrid';
import { LiveWorkflow } from '../../components/dashboard/LiveWorkflow';
import { ActionRequiredPanel } from '../../components/dashboard/ActionRequiredPanel';
import type { DashboardAlert } from '../../components/dashboard/ActionRequiredPanel';
import { AnalyticsCharts } from '../../components/dashboard/AnalyticsCharts';
import { LaboratoryMonitor, PharmacyMonitor, BillingMonitor } from '../../components/dashboard/Monitors';
import { ActivityFeed } from '../../components/dashboard/ActivityFeed';
import { SmartInsights } from '../../components/dashboard/SmartInsights';
import { PendingActionsSummary } from '../../components/dashboard/PendingActionsSummary';
import { StaffAvailability } from '../../components/dashboard/StaffAvailability';
import { RestockModal } from '../../components/dashboard/RestockModal';
import { ActionDetailsModal } from '../../components/dashboard/ActionDetailsModal';

export function AdminDashboard() {
  const [dateFilter, setDateFilter] = useState<DateFilter>('Today');
  const [isRestockModalOpen, setIsRestockModalOpen] = useState(false);
  const [selectedActionAlert, setSelectedActionAlert] = useState<DashboardAlert | null>(null);
  const store = useAppStore();

  const activeEmergencies = store.emergencyCases.filter(e => e.status === 'Active');
  const isEmergency = activeEmergencies.length > 0;

  // Filtered Data based on Date
  const filteredAppointments = useMemo(() => filterByDate(store.appointments, dateFilter), [store.appointments, dateFilter]);
  const filteredInvoices = useMemo(() => filterByDate(store.invoices, dateFilter), [store.invoices, dateFilter]);
  const filteredLabs = useMemo(() => filterByDate(store.labRequests, dateFilter), [store.labRequests, dateFilter]);
  const filteredPrescriptions = useMemo(() => filterByDate(store.prescriptions, dateFilter), [store.prescriptions, dateFilter]);

  // Derived Metrics
  const totalPatientsValue = store.patients.length;
  const todayAppointmentsValue = filteredAppointments.length;
  const completedAppointmentsValue = filteredAppointments.filter(a => a.status === 'Completed').length;
  const todayRevenueValue = filteredInvoices.filter(i => i.status === 'Paid').reduce((acc, i) => acc + i.total, 0);
  
  const pendingLabsCount = store.labRequests.filter(l => l.status === 'Pending').length;
  const pendingRxCount = store.prescriptions.filter(p => p.status === 'Pending').length;
  const activeEmergenciesCount = activeEmergencies.length;
  
  const doctorsAvailableValue = store.users.filter(u => u.role === 'DOCTOR' && u.status === 'ACTIVE').length;
  const totalDoctors = store.users.filter(u => u.role === 'DOCTOR').length || 15; // fallback to 15 if no mock doctors

  // Mocking previous period for trends (since we don't have historical snapshot in mock data)
  const metrics = {
    totalPatients: { value: totalPatientsValue, trend: 8.4 },
    todayAppointments: { value: todayAppointmentsValue, trend: 5.2 },
    completedAppointments: { value: completedAppointmentsValue, trend: 12.1 },
    todayRevenue: { value: todayRevenueValue, trend: 15.3 },
    doctorsAvailable: { value: doctorsAvailableValue || 12, total: totalDoctors },
    pendingLabs: { value: pendingLabsCount, trend: 2.1 },
    pendingPrescriptions: { value: pendingRxCount, trend: -4.5 },
    activeEmergencies: { value: activeEmergenciesCount, trend: 0 },
  };

  // Workflow Data
  const receptionQueue = store.appointments.filter(a => ['Booked', 'Confirmed'].includes(a.status)).length;
  const receptionProcessing = store.appointments.filter(a => a.status === 'Checked-in').length;
  const doctorQueue = store.appointments.filter(a => a.status === 'Waiting').length;
  const doctorProcessing = store.appointments.filter(a => a.status === 'In Consultation').length;
  
  const workflowData = {
    reception: { name: 'Reception', icon: <Users size={20} />, pending: receptionQueue, processing: receptionProcessing, completed: filteredAppointments.filter(a => a.status === 'Checked-in' || a.status === 'Waiting' || a.status === 'Completed').length, avgTime: 5, threshold: 10 },
    doctor: { name: 'Doctor', icon: <Shield size={20} />, pending: doctorQueue, processing: doctorProcessing, completed: completedAppointmentsValue, avgTime: 15, threshold: 8 },
    laboratory: { name: 'Laboratory', icon: <TestTube size={20} />, pending: pendingLabsCount, processing: store.labRequests.filter(l => l.status === 'Processing').length, completed: filteredLabs.filter(l => l.status === 'Completed').length, avgTime: 45, threshold: 10 },
    pharmacy: { name: 'Pharmacy', icon: <Pill size={20} />, pending: pendingRxCount, processing: store.prescriptions.filter(p => p.status === 'Processing').length, completed: filteredPrescriptions.filter(p => p.status === 'Dispensed').length, avgTime: 12, threshold: 8 },
    billing: { name: 'Billing', icon: <Receipt size={20} />, pending: store.invoices.filter(i => i.status === 'Pending').length, processing: store.invoices.filter(i => i.status === 'Partially Paid').length, completed: filteredInvoices.filter(i => i.status === 'Paid').length, avgTime: 8, threshold: 5 },
  };

  // Department Performance (Removed as per user request)
  const getDeptStatus = (pending: number, threshold: number) => pending >= threshold ? 'Bottleneck' : pending >= threshold * 0.6 ? 'Moderate' : 'Normal';

  // Action Alerts
  const lowStockMeds = store.medicines.filter(m => m.status === 'Low Stock' || m.status === 'Out of Stock');
  const alerts: DashboardAlert[] = [];
  
  const pushAlert = (alertData: Omit<DashboardAlert, 'onClick'> & { onClick?: () => void }) => {
    alerts.push({
      ...alertData,
      onClick: alertData.onClick || (() => setSelectedActionAlert(alertData as DashboardAlert))
    });
  };

  if (isEmergency) pushAlert({ id: '1', severity: 'HIGH PRIORITY', title: 'Active Emergency Workflow', description: 'Departments coordinating for EMR case.', timestamp: new Date().toISOString() });
  if (workflowData.laboratory.pending >= workflowData.laboratory.threshold) pushAlert({ id: '2', severity: 'ACTION REQUIRED', title: 'Laboratory Bottleneck', description: `Lab queue (${workflowData.laboratory.pending}) exceeds normal threshold.`, timestamp: new Date().toISOString() });
  if (workflowData.pharmacy.pending >= workflowData.pharmacy.threshold) pushAlert({ id: '3', severity: 'ACTION REQUIRED', title: 'Pharmacy Bottleneck', description: `Pharmacy queue (${workflowData.pharmacy.pending}) exceeds normal threshold.`, timestamp: new Date().toISOString() });
  if (lowStockMeds.length > 0) {
    pushAlert({ 
      id: '4', 
      severity: 'ACTION REQUIRED', 
      title: 'Low Medicine Stock', 
      description: `${lowStockMeds.length} medicines are below minimum stock level.`, 
      timestamp: new Date().toISOString(),
      onClick: () => setIsRestockModalOpen(true)
    });
  }
  if (todayAppointmentsValue > 20) pushAlert({ id: '5', severity: 'INFORMATION', title: 'High Appointment Volume', description: 'Appointment volume is higher than usual today.', timestamp: new Date().toISOString() });
  if (alerts.length === 0) pushAlert({ id: '6', severity: 'SUCCESS', title: 'Operations Normal', description: 'All departments operating within expected thresholds.', timestamp: new Date().toISOString() });

  // Monitors Stats
  const labStats = {
    pending: workflowData.laboratory.pending,
    collected: store.labRequests.filter(l => l.status === 'Sample Collected').length,
    processing: workflowData.laboratory.processing,
    completed: workflowData.laboratory.completed,
    avgTime: workflowData.laboratory.avgTime
  };

  const pharmacyStats = {
    pending: workflowData.pharmacy.pending,
    processing: workflowData.pharmacy.processing,
    ready: store.prescriptions.filter(p => p.status === 'Ready').length,
    dispensed: workflowData.pharmacy.completed,
    lowStock: store.medicines.filter(m => m.status === 'Low Stock' || m.status === 'Out of Stock').length
  };

  const billingStats = {
    pending: workflowData.billing.pending,
    processing: workflowData.billing.processing,
    completed: workflowData.billing.completed,
    avgTime: workflowData.billing.avgTime,
    revenue: todayRevenueValue
  };

  // Analytics Data
  const chartData = [
    { name: 'Mon', appointments: 40, completed: 35, cancelled: 5 },
    { name: 'Tue', appointments: 30, completed: 25, cancelled: 2 },
    { name: 'Wed', appointments: 45, completed: 40, cancelled: 3 },
    { name: 'Thu', appointments: 50, completed: 48, cancelled: 1 },
    { name: 'Fri', appointments: Math.max(todayAppointmentsValue, 60), completed: completedAppointmentsValue, cancelled: 4 },
  ];
  const revenueData = [
    { name: 'Consultation', value: todayRevenueValue * 0.4 || 52000 },
    { name: 'Laboratory', value: todayRevenueValue * 0.3 || 31500 },
    { name: 'Pharmacy', value: todayRevenueValue * 0.2 || 28000 },
    { name: 'Other', value: todayRevenueValue * 0.1 || 13000 },
  ];

  // Smart Insights
  const insights = [];
  if (getDeptStatus(workflowData.laboratory.pending, workflowData.laboratory.threshold) === 'Bottleneck') {
    insights.push("Laboratory queue is above the configured operational threshold.");
  }
  if (todayAppointmentsValue > 10) {
    insights.push("Today's appointment volume is higher than the previous period.");
  }
  if (getDeptStatus(workflowData.pharmacy.pending, workflowData.pharmacy.threshold) === 'Moderate') {
    insights.push("Pharmacy workload is currently moderate.");
  }
  if (doctorsAvailableValue >= 10) {
    insights.push("Doctor availability is within normal operating range.");
  }
  if (getDeptStatus(workflowData.billing.pending, workflowData.billing.threshold) === 'Normal') {
    insights.push("Billing queue is operating normally.");
  }
  if (insights.length === 0) insights.push("All systems operating optimally.");

  // Pending Actions
  const doctorWaiting = store.appointments.filter(a => a.status === 'Waiting');
  const nurseTriage = store.appointments.filter(a => a.status === 'Checked-in');

  const pendingActions = [
    { 
      id: '1', 
      label: 'Emergency Cases (All)', 
      count: activeEmergenciesCount, 
      icon: <ShieldAlert size={18} />, 
      urgent: true,
      details: activeEmergencies.map(e => ({ id: e.id, title: `Case ${e.id}`, subtitle: `Status: Active - Started at ${new Date(e.timestamp).toLocaleTimeString()}` }))
    },
    { 
      id: '2', 
      label: 'Doctor: Consultations', 
      count: doctorWaiting.length, 
      icon: <Stethoscope size={18} />, 
      urgent: doctorWaiting.length > workflowData.doctor.threshold,
      details: doctorWaiting.map(a => ({ id: a.id, title: `Patient: ${store.patients.find(p => p.id === a.patientId)?.name || 'Unknown'}`, subtitle: `Appointment: ${a.time} - ${a.type}` }))
    },
    { 
      id: '3', 
      label: 'Nurse: Triage Queue', 
      count: nurseTriage.length, 
      icon: <UserPlus size={18} />, 
      urgent: nurseTriage.length > 5,
      details: nurseTriage.map(a => ({ id: a.id, title: `Patient: ${store.patients.find(p => p.id === a.patientId)?.name || 'Unknown'}`, subtitle: `Waiting for Vitals/Triage - Arrived at ${a.time}` }))
    },
    { 
      id: '4', 
      label: 'Lab Tech: Pending Tests', 
      count: pendingLabsCount, 
      icon: <TestTube size={18} />, 
      urgent: pendingLabsCount > workflowData.laboratory.threshold,
      details: store.labRequests.filter(l => l.status === 'Pending').map(l => ({ id: l.id, title: `Test: ${l.testType}`, subtitle: `Priority: ${l.priority} - Patient: ${store.patients.find(p => p.id === l.patientId)?.name || 'Unknown'}` }))
    },
    { 
      id: '5', 
      label: 'Pharmacist: Pending Rx', 
      count: pendingRxCount, 
      icon: <Pill size={18} />,
      details: store.prescriptions.filter(p => p.status === 'Pending').map(p => ({ id: p.id, title: `Rx: ${p.id}`, subtitle: `Items: ${p.items.length} - Patient: ${store.patients.find(pt => pt.id === p.patientId)?.name || 'Unknown'}` }))
    },
    { 
      id: '6', 
      label: 'Pharmacist: Low Stock', 
      count: lowStockMeds.length, 
      icon: <AlertTriangle size={18} />,
      urgent: lowStockMeds.length > 0,
      details: lowStockMeds.map(m => ({ id: m.id, title: `${m.name} (${m.category})`, subtitle: `Current Stock: ${m.stock} (Min: ${m.minStock})` }))
    },
    { 
      id: '7', 
      label: 'Reception: Pending Bills', 
      count: workflowData.billing.pending, 
      icon: <Receipt size={18} />,
      details: store.invoices.filter(i => i.status === 'Pending').map(i => ({ id: i.id, title: `Invoice: ${i.id}`, subtitle: `Total: ₹${i.total} - Patient: ${store.patients.find(pt => pt.id === i.patientId)?.name || 'Unknown'}` }))
    },
    { 
      id: '8', 
      label: 'Admin: Leave Requests', 
      count: 3, 
      icon: <CalendarClock size={18} />,
      details: [
        { id: 'lr-1', title: 'Dr. Sarah Jenkins', subtitle: 'Annual Leave - Next week' },
        { id: 'lr-2', title: 'Nurse John Doe', subtitle: 'Sick Leave - Today' },
        { id: 'lr-3', title: 'Tech Michael', subtitle: 'Personal Leave - Tomorrow' },
      ]
    },
  ];

  return (
    <div className={cn("min-h-full space-y-6 max-w-7xl mx-auto pb-20 relative transition-colors duration-500", isEmergency ? "bg-slate-900/5 -mx-8 px-8 pt-4 rounded-3xl" : "")}>
      
      {/* Header & Filter */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight uppercase">Hospital Command Center</h1>
          <p className="text-slate-500 font-medium">Real-time operational overview</p>
        </div>
        
        <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow-sm border border-slate-200">
          <Filter size={16} className="text-slate-400" />
          <select 
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value as DateFilter)}
            className="bg-transparent text-sm font-semibold text-slate-700 outline-none cursor-pointer"
          >
            {['Today', 'Yesterday', 'Last 7 Days', 'Last 30 Days', 'This Month', 'All Time'].map(f => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Emergency Banner */}
      {isEmergency && (
        <div className="glass-panel-dark text-white p-6 rounded-2xl border-l-4 border-l-danger-500 shadow-2xl relative overflow-hidden animate-in fade-in slide-in-from-top-4">
          <div className="absolute inset-0 bg-danger-500/10 animate-pulse pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="bg-danger-500/20 p-3 rounded-full">
                <ShieldAlert className="h-8 w-8 text-danger-500" />
              </div>
              <div>
                <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                  EMERGENCY WORKFLOW
                  <Badge variant="danger" className="ml-2 animate-pulse bg-danger-500 text-white border-none shadow-soft">ACTIVE</Badge>
                </h2>
                <p className="text-slate-300 text-sm mt-1">EMR-{new Date().getFullYear()}-{activeEmergencies[0].id.split('-')[2] || '101'} • Departments coordinating.</p>
              </div>
            </div>
            
            <div className="flex flex-col items-end gap-3 mt-4 md:mt-0">
              <div className="flex flex-wrap gap-2">
                {Object.entries(activeEmergencies[0].departments).map(([dept, status]) => (
                  <div key={dept} className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg border border-white/5 backdrop-blur-sm">
                    <span className="text-xs font-medium text-slate-300">{dept}</span>
                    <span className={cn(
                      "text-xs font-bold flex items-center gap-1",
                      status === 'Completed' ? "text-success-400" :
                      status === 'Processing' ? "text-warning-400" : "text-slate-100"
                    )}>
                      {status === 'Completed' ? '✓' : status === 'Processing' ? '⏳' : status === 'Acknowledged' ? '✓' : '⚠️'}
                    </span>
                  </div>
                ))}
              </div>
              <button className="text-xs font-bold bg-white text-danger-600 px-4 py-2 rounded-lg hover:bg-slate-100 transition-colors">
                VIEW EMERGENCY WORKFLOW
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main KPI Grid */}
      <KPIGrid metrics={metrics} />

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        
        {/* Live Workflow (spans 3 cols) */}
        <LiveWorkflow workflowData={workflowData} />

        {/* Action Required Panel (spans 1 col) */}
        <ActionRequiredPanel alerts={alerts} />

        {/* Performance & Summary Column */}
        <div className="col-span-1 flex flex-col gap-6">
          <SmartInsights insights={insights} />
          <PendingActionsSummary actions={pendingActions} />
        </div>

        {/* Operations Column (Spans 3 cols on xl to fill the rest of the row) */}
        <div className="col-span-1 xl:col-span-3 flex flex-col gap-6">
          <StaffAvailability />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 flex-1">
            <PharmacyMonitor pharmacyStats={pharmacyStats} />
            <LaboratoryMonitor labStats={labStats} />
            <BillingMonitor billingStats={billingStats} />
          </div>
        </div>

        {/* Activity Feed Column (spans 1 col) */}
        <div className="col-span-1">
          <ActivityFeed events={store.timeline} />
        </div>

        {/* Analytics (spans 3 cols on xl to fill the rest of the row) */}
        <div className="col-span-1 lg:col-span-2 xl:col-span-3">
          <AnalyticsCharts data={chartData} revenueData={revenueData} />
        </div>
      </div>

      <RestockModal 
        isOpen={isRestockModalOpen} 
        onClose={() => setIsRestockModalOpen(false)} 
        lowStockMeds={lowStockMeds} 
      />

      <ActionDetailsModal 
        alert={selectedActionAlert} 
        onClose={() => setSelectedActionAlert(null)} 
      />
    </div>
  );
}
