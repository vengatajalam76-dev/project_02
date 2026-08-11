import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { cn } from '../../utils/cn';

export function BedOccupancy() {
  const wards = [
    { name: 'ICU', total: 20, occupied: 18, critical: true },
    { name: 'Emergency', total: 30, occupied: 25, critical: false },
    { name: 'General Ward A', total: 50, occupied: 32, critical: false },
    { name: 'General Ward B', total: 50, occupied: 45, critical: false },
    { name: 'Pediatrics', total: 25, occupied: 15, critical: false },
  ];

  return (
    <Card className="col-span-1 h-full max-h-[500px] flex flex-col">
      <CardHeader className="pb-3 border-b border-slate-100">
        <CardTitle>Bed Occupancy Rate</CardTitle>
      </CardHeader>
      <CardContent className="p-5 overflow-y-auto flex-1 custom-scrollbar space-y-6">
        {wards.map((ward) => {
          const occupancyRate = Math.round((ward.occupied / ward.total) * 100);
          const isFull = occupancyRate >= 90;
          const isWarning = occupancyRate >= 75 && !isFull;
          
          let colorClass = 'bg-success-500';
          let bgClass = 'bg-success-100';
          
          if (isFull) {
            colorClass = 'bg-danger-500';
            bgClass = 'bg-danger-100';
          } else if (isWarning) {
            colorClass = 'bg-warning-500';
            bgClass = 'bg-warning-100';
          }

          return (
            <div key={ward.name} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  {ward.name}
                  {ward.critical && <span className="px-1.5 py-0.5 rounded text-[10px] bg-danger-50 text-danger-600 border border-danger-200">Critical Care</span>}
                </span>
                <span className={cn("text-xs font-bold", isFull ? "text-danger-600" : isWarning ? "text-warning-600" : "text-slate-600")}>
                  {ward.occupied} / {ward.total} ({occupancyRate}%)
                </span>
              </div>
              <div className={cn("h-2.5 w-full rounded-full overflow-hidden", bgClass)}>
                <div 
                  className={cn("h-full transition-all duration-1000 ease-out relative", colorClass)} 
                  style={{ width: `${occupancyRate}%` }}
                >
                  {isFull && <div className="absolute inset-0 bg-white/20 animate-pulse" />}
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
