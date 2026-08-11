import { useAppStore } from '../../store';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../../components/ui/Table';
import { HeartPulse } from 'lucide-react';

export function NurseDashboard() {
  const { patients } = useAppStore();

  const handleRecordVitals = (patientId: string) => {
    alert(`Vitals recording for patient ${patientId} would open here.`);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-800">Nurse Dashboard - Rounds & Vitals</h1>
      
      <Card>
        <CardHeader><CardTitle>Assigned Patients</CardTitle></CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Ward / Bed</TableHead>
                <TableHead>Next Round</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {patients.slice(0, 3).map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.id}</TableCell>
                  <TableCell>{p.name}</TableCell>
                  <TableCell>Ward A - Bed {Math.floor(Math.random() * 10) + 1}</TableCell>
                  <TableCell>In 30 mins</TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" onClick={() => handleRecordVitals(p.id)} className="gap-2 bg-indigo-600 hover:bg-indigo-700">
                      <HeartPulse size={14} /> Record Vitals
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
