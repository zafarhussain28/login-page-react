import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { motion } from 'framer-motion';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    agency: 'no'
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full Name is required';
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
      await register(formData);
      navigate('/account');
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormInvalid = !formData.name || !formData.email || !formData.password || !/\S+@\S+\.\S+/.test(formData.email);

  return (
    <motion.div 
      initial={{ x: 30, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -30, opacity: 0 }}
      className="flex-1 flex flex-col p-6 overflow-y-auto"
    >
      <h1 className="text-2xl font-semibold text-dark mt-4 mb-8">
        Create your <br /> PopX account
      </h1>

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col space-y-4">
        <InputField
          label="Full Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          required
        />
        <InputField
          label="Phone Number"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />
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
        <InputField
          label="Company Name"
          name="company"
          value={formData.company}
          onChange={handleChange}
        />

        <div className="!mt-6 mb-8">
          <p className="text-sm font-semibold text-dark mb-3">
            Are you an Agency? <span className="text-red-500">*</span>
          </p>
          <div className="flex items-center space-x-6">
            <label className="flex items-center cursor-pointer group">
              <input 
                type="radio" 
                name="agency" 
                value="yes" 
                checked={formData.agency === 'yes'}
                onChange={handleChange}
                className="w-4 h-4 accent-primary border-gray-300"
              />
              <span className="ml-2 text-sm font-medium text-dark group-hover:text-primary transition-colors">Yes</span>
            </label>
            <label className="flex items-center cursor-pointer group">
              <input 
                type="radio" 
                name="agency" 
                value="no" 
                checked={formData.agency === 'no'}
                onChange={handleChange}
                className="w-4 h-4 accent-primary border-gray-300"
              />
              <span className="ml-2 text-sm font-medium text-dark group-hover:text-primary transition-colors">No</span>
            </label>
          </div>
        </div>

        <div className="!mt-auto pt-6 pb-2">
          <Button 
            type="submit" 
            disabled={isSubmitting || isFormInvalid}
          >
            {isSubmitting ? 'Creating account...' : 'Create Account'}
          </Button>
        </div>
      </form>
    </motion.div>
  );
};

export default RegisterPage;
