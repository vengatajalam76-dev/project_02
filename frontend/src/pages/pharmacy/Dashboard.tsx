import { useAppStore } from '../../store';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../../components/ui/Table';
import { StatusBadge } from '../../components/ui/Badge';
import { PackageCheck } from 'lucide-react';

export function PharmacyDashboard() {
  const { prescriptions, patients, updatePrescriptionStatus } = useAppStore();

  const handleDispense = (id: string) => {
    updatePrescriptionStatus(id, 'Dispensed');
    alert('Medicine Dispensed');
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-800">Pharmacy Queue</h1>
      
      <Card>
        <CardHeader><CardTitle>Pending Prescriptions</CardTitle></CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>RX ID</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Medicines</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {prescriptions.map((rx) => {
                const patient = patients.find(p => p.id === rx.patientId);
                return (
                  <TableRow key={rx.id}>
                    <TableCell className="font-medium">{rx.id}</TableCell>
                    <TableCell>{patient?.name}</TableCell>
                    <TableCell>{rx.items.map(i => i.name).join(', ')}</TableCell>
                    <TableCell><StatusBadge status={rx.status} /></TableCell>
                    <TableCell className="text-right">
                      {rx.status !== 'Dispensed' && (
                        <Button size="sm" onClick={() => handleDispense(rx.id)} className="gap-2 bg-emerald-600 hover:bg-emerald-700">
                          <PackageCheck size={14} /> Dispense
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
              {prescriptions.length === 0 && (
                <TableRow><TableCell colSpan={5} className="text-center py-8 text-slate-500">No pending prescriptions</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
