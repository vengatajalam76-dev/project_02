import { Wrench } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';

export function ComingSoon() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 animate-in fade-in zoom-in-95">
      <Card className="w-full max-w-md text-center border-slate-200">
        <CardContent className="p-10 flex flex-col items-center justify-center space-y-4">
          <div className="bg-primary-50 p-4 rounded-full text-primary-600 mb-2">
            <Wrench size={48} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Coming Soon</h1>
          <p className="text-slate-500 font-medium max-w-[250px]">
            This module is currently under development and will be available in a future update.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
