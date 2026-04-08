import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { motion } from 'framer-motion';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setServerError('');
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.password.trim()) newErrors.password = 'Password is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await login(formData.email, formData.password);
      navigate('/account');
    } catch (err) {
      setServerError(err.message || 'Login failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormInvalid = !formData.email || !formData.password || !/\S+@\S+\.\S+/.test(formData.email);

  return (
    <motion.div 
      initial={{ x: 30, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -30, opacity: 0 }}
      className="flex-1 flex flex-col p-6"
    >
      <h1 className="text-2xl font-semibold text-dark mt-4 mb-4">
        Signin to your <br /> PopX account
      </h1>

      <p className="text-sm text-subtext leading-6 mb-8">
        Lorem ipsum dolor sit amet,<br />
        consectetur adipiscing elit,
      </p>

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col space-y-4">
        <InputField
          label="Email Address"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          required
        />
        <InputField
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          required
        />

        {serverError && (
          <p className="text-red-500 text-[12px] !mt-2 font-medium">{serverError}</p>
        )}

        <div className="!mt-8">
          <Button 
            type="submit" 
            disabled={isSubmitting || isFormInvalid}
          >
            {isSubmitting ? 'Signing in...' : 'Login'}
          </Button>
        </div>
      </form>
    </motion.div>
  );
};

export default LoginPage;
