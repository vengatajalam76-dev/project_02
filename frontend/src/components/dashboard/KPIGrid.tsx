import { Card, CardContent } from '../ui/Card';
import { Users, Calendar, CheckCircle2, DollarSign, Activity, TestTube, Pill, ShieldAlert } from 'lucide-react';
import { cn } from '../../utils/cn';

interface KPIGridProps {
  metrics: {
    totalPatients: { value: number; trend: number };
    todayAppointments: { value: number; trend: number };
    completedAppointments: { value: number; trend: number };
    todayRevenue: { value: number; trend: number };
    doctorsAvailable: { value: number; total: number };
    pendingLabs: { value: number; trend: number };
    pendingPrescriptions: { value: number; trend: number };
    activeEmergencies: { value: number; trend: number };
  };
}

export function KPIGrid({ metrics }: KPIGridProps) {
  const formatTrend = (trend: number) => {
    if (trend === 0) return 'Same as previous';
    const sign = trend > 0 ? '+' : '';
    return `${sign}${trend.toFixed(1)}% from previous`;
  };

  const trendColor = (trend: number, invert = false) => {
    if (trend === 0) return 'text-slate-500';
    if (invert) {
      return trend > 0 ? 'text-danger-500' : 'text-success-500';
    }
    return trend > 0 ? 'text-success-500' : 'text-danger-500';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      
      {/* Total Patients */}
      <Card className="hover:-translate-y-1 transition-transform duration-300">
        <CardContent className="p-5 flex items-center gap-4">
          <div className="h-12 w-12 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center shadow-inner-soft">
            <Users size={24} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Patients</p>
            <h3 className="text-2xl font-bold text-slate-800">{metrics.totalPatients.value.toLocaleString()}</h3>
            <p className={cn("text-xs font-medium mt-1", trendColor(metrics.totalPatients.trend))}>
              {formatTrend(metrics.totalPatients.trend)}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Appointments */}
      <Card className="hover:-translate-y-1 transition-transform duration-300">
        <CardContent className="p-5 flex items-center gap-4">
          <div className="h-12 w-12 bg-secondary-50 text-secondary-600 rounded-xl flex items-center justify-center shadow-inner-soft">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Appointments</p>
            <h3 className="text-2xl font-bold text-slate-800">{metrics.todayAppointments.value}</h3>
            <p className={cn("text-xs font-medium mt-1", trendColor(metrics.todayAppointments.trend))}>
              {formatTrend(metrics.todayAppointments.trend)}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Completed Appointments */}
      <Card className="hover:-translate-y-1 transition-transform duration-300">
        <CardContent className="p-5 flex items-center gap-4">
          <div className="h-12 w-12 bg-success-50 text-success-600 rounded-xl flex items-center justify-center shadow-inner-soft">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Completed</p>
            <h3 className="text-2xl font-bold text-slate-800">{metrics.completedAppointments.value}</h3>
            <p className={cn("text-xs font-medium mt-1", trendColor(metrics.completedAppointments.trend))}>
              {formatTrend(metrics.completedAppointments.trend)}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Revenue */}
      <Card className="hover:-translate-y-1 transition-transform duration-300">
        <CardContent className="p-5 flex items-center gap-4">
          <div className="h-12 w-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shadow-inner-soft">
            <DollarSign size={24} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Revenue</p>
            <h3 className="text-2xl font-bold text-slate-800">₹{metrics.todayRevenue.value.toLocaleString()}</h3>
            <p className={cn("text-xs font-medium mt-1", trendColor(metrics.todayRevenue.trend))}>
              {formatTrend(metrics.todayRevenue.trend)}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Doctors Available */}
      <Card className="hover:-translate-y-1 transition-transform duration-300">
        <CardContent className="p-5 flex items-center gap-4">
          <div className="h-12 w-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shadow-inner-soft">
            <Activity size={24} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Doctors Available</p>
            <h3 className="text-2xl font-bold text-slate-800">{metrics.doctorsAvailable.value} / {metrics.doctorsAvailable.total}</h3>
            <p className="text-xs font-medium mt-1 text-slate-500">
              {Math.round((metrics.doctorsAvailable.value / Math.max(metrics.doctorsAvailable.total, 1)) * 100)}% available
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Pending Labs */}
      <Card className="hover:-translate-y-1 transition-transform duration-300">
        <CardContent className="p-5 flex items-center gap-4">
          <div className="h-12 w-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center shadow-inner-soft">
            <TestTube size={24} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Pending Labs</p>
            <h3 className="text-2xl font-bold text-slate-800">{metrics.pendingLabs.value}</h3>
            <p className={cn("text-xs font-medium mt-1", trendColor(metrics.pendingLabs.trend, true))}>
              {formatTrend(metrics.pendingLabs.trend)}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Pending Prescriptions */}
      <Card className="hover:-translate-y-1 transition-transform duration-300">
        <CardContent className="p-5 flex items-center gap-4">
          <div className="h-12 w-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center shadow-inner-soft">
            <Pill size={24} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Pending Rx</p>
            <h3 className="text-2xl font-bold text-slate-800">{metrics.pendingPrescriptions.value}</h3>
            <p className={cn("text-xs font-medium mt-1", trendColor(metrics.pendingPrescriptions.trend, true))}>
              {formatTrend(metrics.pendingPrescriptions.trend)}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Active Emergencies */}
      <Card className="hover:-translate-y-1 transition-transform duration-300">
        <CardContent className="p-5 flex items-center gap-4">
          <div className="h-12 w-12 bg-danger-50 text-danger-600 rounded-xl flex items-center justify-center shadow-inner-soft">
            <ShieldAlert size={24} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Emergencies</p>
            <h3 className="text-2xl font-bold text-slate-800">{metrics.activeEmergencies.value}</h3>
            {metrics.activeEmergencies.value > 0 ? (
              <p className="text-xs font-bold mt-1 text-danger-600 animate-pulse">ACTIVE CASES</p>
            ) : (
              <p className="text-xs font-medium mt-1 text-slate-500">All clear</p>
            )}
          </div>
        </CardContent>
      </Card>
      
    </div>
  );
}
