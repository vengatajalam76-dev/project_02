import { useAppStore } from '../../store';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../../components/ui/Table';
import { StatusBadge } from '../../components/ui/Badge';
import { FileCheck } from 'lucide-react';

export function LabDashboard() {
  const { labRequests, patients, createLabReport } = useAppStore();

  const handleProcess = (requestId: string, patientId: string) => {
    createLabReport({
      requestId,
      patientId,
      technicianId: 'U-006',
      date: new Date().toISOString(),
      result: 'Normal',
      referenceRange: 'Standard',
      remarks: 'Automated processing via hackathon demo'
    });
    alert('Lab Report Finalized & Sent to Doctor');
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-800">Laboratory Queue</h1>
      
      <Card>
        <CardHeader><CardTitle>Pending Requests</CardTitle></CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Test ID</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Test Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {labRequests.map((req) => {
                const patient = patients.find(p => p.id === req.patientId);
                return (
                  <TableRow key={req.id}>
                    <TableCell className="font-medium">{req.id}</TableCell>
                    <TableCell>{patient?.name}</TableCell>
                    <TableCell>{req.testType}</TableCell>
                    <TableCell><StatusBadge status={req.status} /></TableCell>
                    <TableCell className="text-right">
                      {req.status === 'Pending' && (
                        <Button size="sm" onClick={() => handleProcess(req.id, req.patientId)} className="gap-2">
                          <FileCheck size={14} /> Process & Report
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
              {labRequests.length === 0 && (
                <TableRow><TableCell colSpan={5} className="text-center py-8 text-slate-500">No pending tests</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
