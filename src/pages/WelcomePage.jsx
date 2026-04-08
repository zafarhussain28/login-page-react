import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import { motion } from 'framer-motion';

const WelcomePage = () => {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex-1 flex flex-col justify-end p-8 pb-12"
    >
      <div className="mb-auto mt-12">
        <h1 className="text-2xl font-semibold text-dark mb-2">Welcome to PopX</h1>
        <p className="text-sm text-subtext leading-6">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>
      </div>

      <div className="space-y-3">
        <Button 
          onClick={() => navigate('/register')}
          className="shadow-sm"
        >
          Create Account
        </Button>
        <Button 
          variant="secondary" 
          onClick={() => navigate('/login')}
          className="shadow-sm"
        >
          Already Registered? Login
        </Button>
      </div>
    </motion.div>
  );
};

export default WelcomePage;
