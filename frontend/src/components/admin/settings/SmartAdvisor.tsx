import { useMemo } from 'react';
import { useSettingsStore } from '../../../store/settingsStore';
import { Activity, ShieldAlert, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { cn } from '../../../utils/cn';

interface Recommendation {
  id: string;
  category: string;
  message: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  targetCategory: string; // the settings tab to navigate to
}

export function SmartAdvisor({ onNavigate }: { onNavigate?: (category: string) => void }) {
  const { settings } = useSettingsStore();

  const recommendations = useMemo(() => {
    const recs: Recommendation[] = [];

    // Security Checks
    if (!settings.security.requireUppercase || !settings.security.requireSpecialChars) {
      recs.push({ id: 'sec-1', category: 'Security', message: 'Weak password policy. Recommend requiring uppercase and special characters.', severity: 'HIGH', targetCategory: 'security' });
    }
    if (settings.security.passwordExpiryDays > 90 || settings.security.passwordExpiryDays === 0) {
      recs.push({ id: 'sec-2', category: 'Security', message: 'Password expiry is disabled or too long. Set to 90 days or fewer.', severity: 'MEDIUM', targetCategory: 'security' });
    }
    if (settings.security.maxFailedAttempts > 5) {
      recs.push({ id: 'sec-3', category: 'Security', message: 'High number of allowed failed login attempts. Recommend 5 or fewer.', severity: 'MEDIUM', targetCategory: 'security' });
    }

    // Hospital Checks
    if (!settings.hospital.emergencyContact) {
      recs.push({ id: 'hosp-1', category: 'Hospital', message: 'No emergency contact configured for the hospital.', severity: 'HIGH', targetCategory: 'hospital' });
    }

    // Appointment Checks
    if (settings.appointments.cancellationWindowHours < 24) {
      recs.push({ id: 'apt-1', category: 'Appointments', message: 'Short cancellation window may lead to scheduling inefficiencies.', severity: 'LOW', targetCategory: 'appointments' });
    }

    // Notification Checks
    if (!settings.notifications.emergency.sms) {
      recs.push({ id: 'not-1', category: 'Notifications', message: 'SMS notifications for Emergency events are disabled. Critical alerts may be missed.', severity: 'HIGH', targetCategory: 'notifications' });
    }

    return recs.sort((a, b) => {
      const p = { HIGH: 3, MEDIUM: 2, LOW: 1 };
      return p[b.severity] - p[a.severity];
    });
  }, [settings]);

  const healthScore = Math.max(0, 100 - (
    recommendations.filter(r => r.severity === 'HIGH').length * 15 +
    recommendations.filter(r => r.severity === 'MEDIUM').length * 8 +
    recommendations.filter(r => r.severity === 'LOW').length * 3
  ));

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-emerald-500';
    if (score >= 70) return 'text-amber-500';
    return 'text-rose-500';
  };

  return (
    <div className="p-6 space-y-6 animate-in fade-in duration-500">
      
      <div className="bg-slate-900 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute -right-20 -top-20 opacity-10 blur-3xl pointer-events-none">
          <div className="w-64 h-64 bg-primary-400 rounded-full"></div>
        </div>

        <div className="relative z-10 flex-1">
          <h2 className="text-xl md:text-2xl font-black text-white tracking-tight flex items-center gap-3 mb-2">
            <Activity className="text-primary-400" size={28} />
            CONFIGURATION HEALTH
          </h2>
          <p className="text-slate-400 font-medium">SmartAdvisor dynamically evaluates your system settings against healthcare security and operational best practices.</p>
        </div>

        <div className="relative z-10 flex items-center gap-4 bg-slate-800/50 p-4 rounded-xl border border-slate-700 backdrop-blur-sm">
          <div className="text-right">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Health Score</div>
            <div className="flex items-baseline gap-1">
              <span className={cn("text-4xl font-black leading-none", getScoreColor(healthScore))}>{healthScore}</span>
              <span className="text-sm font-bold text-slate-500">/ 100</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center gap-2 mb-4">
          <ShieldAlert size={18} className="text-slate-400" />
          Actionable Recommendations ({recommendations.length})
        </h3>

        {recommendations.length === 0 ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center flex flex-col items-center">
            <div className="h-12 w-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-3">
              <CheckCircle2 size={24} />
            </div>
            <h4 className="text-emerald-900 font-bold mb-1">System Perfectly Configured</h4>
            <p className="text-emerald-700 text-sm">All configurations align with SmartCare operational and security guidelines.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {recommendations.map(rec => (
              <div key={rec.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-start gap-4">
                <div className={cn(
                  "p-2 rounded-lg shrink-0 mt-0.5",
                  rec.severity === 'HIGH' ? 'bg-rose-100 text-rose-600' :
                  rec.severity === 'MEDIUM' ? 'bg-amber-100 text-amber-600' :
                  'bg-blue-100 text-blue-600'
                )}>
                  <AlertTriangle size={18} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={cn(
                      "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border",
                      rec.severity === 'HIGH' ? 'bg-rose-50 border-rose-200 text-rose-700' :
                      rec.severity === 'MEDIUM' ? 'bg-amber-50 border-amber-200 text-amber-700' :
                      'bg-blue-50 border-blue-200 text-blue-700'
                    )}>{rec.severity} PRIORITY</span>
                    <span className="text-xs font-bold text-slate-500 uppercase">{rec.category}</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-800">{rec.message}</p>
                </div>
                <button 
                  onClick={() => onNavigate?.(rec.targetCategory)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-2 shrink-0"
                >
                  Fix Now <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
