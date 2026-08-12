import { useState } from 'react';
import { X, AlertTriangle, Plus } from 'lucide-react';
import type { Medicine } from '../../types';
import { useAppStore } from '../../store';

interface RestockModalProps {
  isOpen: boolean;
  onClose: () => void;
  lowStockMeds: Medicine[];
}

export function RestockModal({ isOpen, onClose, lowStockMeds }: RestockModalProps) {
  const restockMedicine = useAppStore((state) => state.restockMedicine);
  const [restockAmounts, setRestockAmounts] = useState<Record<string, string>>({});

  const handleRestock = (medId: string, minStock: number) => {
    const inputAmount = parseInt(restockAmounts[medId] || '');
    const amount = isNaN(inputAmount) || inputAmount <= 0 
      ? Math.max(50, minStock * 2) 
      : inputAmount;
    
    restockMedicine(medId, amount);
    
    // Clear input for this med
    setRestockAmounts(prev => {
      const next = { ...prev };
      delete next[medId];
      return next;
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in zoom-in-95">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <div className="bg-warning-100 p-2 rounded-lg text-warning-600">
              <AlertTriangle size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Low Stock Medicines</h2>
              <p className="text-xs text-slate-500">{lowStockMeds.length} items require attention</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-4 max-h-[60vh] overflow-y-auto space-y-4">
          {lowStockMeds.length === 0 ? (
            <div className="text-center p-8 text-slate-400">
              All medicines are adequately stocked.
            </div>
          ) : (
            lowStockMeds.map((med) => (
              <div key={med.id} className="border border-slate-100 rounded-xl p-4 bg-white hover:border-slate-200 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-slate-900">{med.name}</h3>
                    <p className="text-sm text-slate-500">{med.category} • Batch: {med.batch}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm">
                      <span className="text-danger-600 font-medium">
                        Current: {med.stock} units
                      </span>
                      <span className="text-slate-400">|</span>
                      <span className="text-slate-600">
                        Min Required: {med.minStock} units
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input 
                      type="number"
                      min="1"
                      placeholder="Qty"
                      value={restockAmounts[med.id] || ''}
                      onChange={(e) => setRestockAmounts({...restockAmounts, [med.id]: e.target.value})}
                      className="w-20 px-2 py-1.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500"
                    />
                    <button 
                      onClick={() => handleRestock(med.id, med.minStock)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-primary-50 text-primary-700 hover:bg-primary-100 rounded-lg text-sm font-semibold transition-colors"
                    >
                      <Plus size={16} />
                      Restock
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
