import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Tabs } from '../../components/ui/Tabs';
import { Pill, TestTube, Save } from 'lucide-react';

export function DoctorConsultation() {
  const { aptId } = useParams();
  const navigate = useNavigate();
  const { appointments, patients, currentUser, createPrescription, createLabRequest, updateAppointmentStatus } = useAppStore();
  
  const [activeTab, setActiveTab] = useState('Overview');
  const [prescMedicine, setPrescMedicine] = useState('');
  const [labTest, setLabTest] = useState('');

  const appointment = appointments.find(a => a.id === aptId);
  const patient = patients.find(p => p.id === appointment?.patientId);

  if (!appointment || !patient) return <div>Invalid Consultation</div>;

  const handlePrescribe = () => {
    if (!prescMedicine) return;
    createPrescription({
      patientId: patient.id,
      doctorId: currentUser!.id,
      date: new Date().toISOString(),
      items: [{ medicineId: 'MED-001', name: prescMedicine, dosage: '1 pill', frequency: 'Twice daily', duration: '5 days', instructions: 'After meals' }],
      status: 'Pending'
    });
    setPrescMedicine('');
    alert('Prescription created & sent to Pharmacy');
  };

  const handleLabRequest = () => {
    if (!labTest) return;
    createLabRequest({
      patientId: patient.id,
      doctorId: currentUser!.id,
      date: new Date().toISOString(),
      testType: labTest,
      priority: 'Routine',
      status: 'Pending',
      clinicalNotes: 'Routine check'
    });
    setLabTest('');
    alert('Lab request created & sent to Laboratory');
  };

  const handleComplete = () => {
    updateAppointmentStatus(appointment.id, 'Completed');
    navigate('/doctor/queue');
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Consultation Workspace</h1>
          <p className="text-slate-500">Patient: {patient.name} ({patient.id})</p>
        </div>
        <Button onClick={handleComplete} className="gap-2 bg-emerald-600 hover:bg-emerald-700">
          <Save size={16} /> Complete Consultation
        </Button>
      </div>

      <Tabs 
        tabs={['Overview', 'Prescriptions', 'Lab Requests', 'History']} 
        activeTab={activeTab} 
        onChange={setActiveTab} 
      />

      {activeTab === 'Overview' && (
        <Card>
          <CardHeader><CardTitle>Clinical Notes</CardTitle></CardHeader>
          <CardContent>
            <textarea className="w-full h-40 p-3 border rounded-lg resize-none focus:ring-2 focus:ring-primary-500" placeholder="Type examination notes here..."></textarea>
          </CardContent>
        </Card>
      )}

      {activeTab === 'Prescriptions' && (
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Pill size={18} /> Add Prescription</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <Input 
                placeholder="Medicine Name (e.g. Paracetamol 500mg)" 
                value={prescMedicine}
                onChange={(e) => setPrescMedicine(e.target.value)}
              />
              <Button onClick={handlePrescribe}>Send to Pharmacy</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === 'Lab Requests' && (
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><TestTube size={18} /> Request Lab Test</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <select 
                className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
                value={labTest}
                onChange={(e) => setLabTest(e.target.value)}
              >
                <option value="">Select Test...</option>
                <option value="CBC">Complete Blood Count (CBC)</option>
                <option value="Lipid Profile">Lipid Profile</option>
                <option value="Blood Sugar">Fasting Blood Sugar</option>
              </select>
              <Button onClick={handleLabRequest}>Send to Lab</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
