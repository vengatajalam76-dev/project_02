import { useNavigate } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { Button } from '../../components/ui/Button';

export function Unauthorized() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 text-center">
      <div className="h-20 w-20 bg-red-100 text-danger rounded-full flex items-center justify-center mb-6">
        <ShieldAlert size={40} />
      </div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Access Denied</h1>
      <p className="text-slate-500 max-w-md mb-8">
        You do not have permission to view this page. If you believe this is an error, please contact the system administrator.
      </p>
      <Button onClick={() => navigate(-1)} variant="primary">
        Go Back
      </Button>
    </div>
  );
}


