import { useNavigate } from 'react-router-dom';
import { logout } from '../../auth/services/authApi';
import { toast } from '../../../shared/components/Toast';

const DashboardPage = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      toast({
        message: 'تم تسجيل الخروج بنجاح',
      });
    } catch (error) {
      console.log(error);
      toast({
        message: `${error}` || 'something went wrong',
        type: 'error',
      });
    }

    navigate('/login'); // redirect للـ login بعد logout
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Welcome!</h1>

      <button
        onClick={handleLogout}
        className="px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition cursor-pointer"
      >
        Logout
      </button>
    </div>
  );
};

export default DashboardPage;
