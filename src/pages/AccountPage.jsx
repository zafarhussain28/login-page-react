import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const AccountPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1 flex flex-col bg-[#F7F8F9]"
    >
      <div className="bg-white p-6 shadow-sm border-b border-gray-100">
        <h2 className="text-[18px] font-semibold text-dark">Account Settings</h2>
      </div>

      <div className="p-6">
        <div className="flex items-center space-x-4 mb-8">
          <div className="relative">
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white shadow-sm bg-gray-100">
              <img 
                src="https://i.pravatar.cc/100" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 bg-primary w-6 h-6 rounded-full flex items-center justify-center border-2 border-white cursor-pointer hover:opacity-90 transition-all">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                <circle cx="12" cy="13" r="4"></circle>
              </svg>
            </div>
          </div>
          
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-dark">{user?.name || 'User Name'}</h3>
            <p className="text-sm text-subtext">{user?.email || 'user@example.com'}</p>
          </div>
        </div>

        <div className="mb-12">
          <p className="text-sm text-dark leading-6">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
          </p>
        </div>

        <div className="border-t border-dashed border-gray-300 pt-8 mt-auto">
          <button 
            onClick={handleLogout}
            className="text-primary font-semibold text-sm hover:underline transition-all cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default AccountPage;
