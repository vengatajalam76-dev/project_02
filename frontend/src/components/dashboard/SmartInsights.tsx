import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Lightbulb } from 'lucide-react';


interface SmartInsightsProps {
  insights: string[];
}

export function SmartInsights({ insights }: SmartInsightsProps) {
  return (
    <Card className="col-span-1 h-full bg-gradient-to-br from-slate-900 to-slate-800 text-white border-none shadow-xl overflow-hidden relative">
      <div className="absolute top-0 right-0 -mt-16 -mr-16 w-48 h-48 bg-primary-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
      
      <CardHeader className="relative z-10 pb-4 border-b border-white/10">
        <CardTitle className="text-white flex items-center gap-2">
          <Lightbulb className="text-amber-400" size={20} />
          Smart Operational Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="relative z-10 p-5 space-y-4">
        {insights.length === 0 ? (
          <p className="text-slate-400 text-sm italic">Analyzing operational data...</p>
        ) : (
          insights.map((insight, idx) => (
            <div key={idx} className="flex gap-3 items-start p-3 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
              <div className="h-1.5 w-1.5 rounded-full bg-primary-400 mt-2 shrink-0 shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
              <p className="text-sm text-slate-200 leading-relaxed font-medium">
                {insight}
              </p>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
