// src/auth/Logout.jsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { logout } from '../services/api';  // ✅ Make sure this sends refresh token
import '../auth/authStyle/logout.css';     // optional: style if needed

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    const performLogout = async () => {
      try {
        await logout(); // 🔥 this should send { refresh } token
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        navigate('/login');
      } catch (err) {
        console.error('Logout error:', err);
        toast.error('Logout failed');
      }
    };

    performLogout();
  }, [navigate]);

  return <div className="text-center mt-10">Logging out...</div>;
}
