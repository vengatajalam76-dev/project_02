import { useState } from 'react';
import { X, UserPlus, AlertTriangle } from 'lucide-react';
import { useAppStore } from '../../../store';
import { Button } from '../../ui/Button';

interface PatientRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PatientRegistrationModal({ isOpen, onClose }: PatientRegistrationModalProps) {
  const addPatient = useAppStore((state) => state.addPatient);
  const existingPatients = useAppStore((state) => state.patients);
  
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male' as 'Male' | 'Female' | 'Other',
    phone: '',
    email: '',
    address: '',
    bloodGroup: 'A+',
    allergies: '',
    emergencyContact: '',
    department: 'General Medicine',
  });

  const [duplicateWarning, setDuplicateWarning] = useState<string | null>(null);

  const checkDuplicates = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Check for duplicates
    if (value.length > 3) {
      const isDuplicate = existingPatients.some(p => 
        (field === 'phone' && p.phone.includes(value)) ||
        (field === 'email' && p.email?.toLowerCase().includes(value.toLowerCase())) ||
        (field === 'name' && p.name.toLowerCase() === value.toLowerCase())
      );
      
      if (isDuplicate) {
        setDuplicateWarning(`A patient with a matching ${field} already exists in the system.`);
      } else {
        setDuplicateWarning(null);
      }
    } else {
      setDuplicateWarning(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    addPatient({
      name: formData.name,
      age: parseInt(formData.age),
      gender: formData.gender,
      phone: formData.phone,
      email: formData.email,
      address: formData.address,
      bloodGroup: formData.bloodGroup,
      allergies: formData.allergies ? formData.allergies.split(',').map(a => a.trim()) : [],
      currentMedications: [],
      lastVisit: new Date().toISOString(),
      status: 'Active',
      qrCode: '', // Generated in store
      department: formData.department,
      registrationDate: new Date().toISOString(),
      currentJourneyStage: 'Registration',
      emergencyContact: formData.emergencyContact
    });

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary-100 p-2 rounded-xl text-primary-600">
              <UserPlus size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Register New Patient</h2>
              <p className="text-sm text-slate-500">Enter patient details to create a new profile.</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X size={24} />
          </button>
        </div>

        {duplicateWarning && (
          <div className="mx-6 mt-6 p-4 bg-warning-50 border border-warning-200 rounded-xl flex items-start gap-3">
            <AlertTriangle className="text-warning-600 shrink-0" size={20} />
            <div>
              <h4 className="font-semibold text-warning-800 text-sm">Possible Duplicate Detected</h4>
              <p className="text-warning-700 text-sm">{duplicateWarning}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
              <input 
                required 
                type="text" 
                value={formData.name}
                onChange={(e) => checkDuplicates('name', e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500" 
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Age *</label>
                <input required type="number" min="0" value={formData.age} onChange={(e) => setFormData({...formData, age: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Gender</label>
                <select value={formData.gender} onChange={(e) => setFormData({...formData, gender: e.target.value as any})} className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number *</label>
              <input required type="tel" value={formData.phone} onChange={(e) => checkDuplicates('phone', e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
              <input type="email" value={formData.email} onChange={(e) => checkDuplicates('email', e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Residential Address</label>
              <input type="text" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Emergency Contact</label>
              <input type="text" placeholder="Name & Phone" value={formData.emergencyContact} onChange={(e) => setFormData({...formData, emergencyContact: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Blood Group</label>
              <select value={formData.bloodGroup} onChange={(e) => setFormData({...formData, bloodGroup: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500">
                <option value="A+">A+</option><option value="A-">A-</option>
                <option value="B+">B+</option><option value="B-">B-</option>
                <option value="AB+">AB+</option><option value="AB-">AB-</option>
                <option value="O+">O+</option><option value="O-">O-</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Allergies (comma separated)</label>
              <input type="text" placeholder="e.g. Penicillin, Peanuts" value={formData.allergies} onChange={(e) => setFormData({...formData, allergies: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Assign to Department</label>
              <select value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500">
                <option value="General Medicine">General Medicine</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Neurology">Neurology</option>
                <option value="Orthopedics">Orthopedics</option>
                <option value="Pediatrics">Pediatrics</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-slate-100">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Complete Registration</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
