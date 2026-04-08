import React from 'react';

const InputField = ({ 
  label, 
  name, 
  type = 'text', 
  value, 
  onChange, 
  placeholder, 
  error, 
  required = false 
}) => {
  return (
    <div className="w-full">
      <div className="relative">
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder}
          className={`
            w-full px-4 pt-6 pb-2 border border-gray-300 rounded-lg outline-none 
            transition-all duration-200 text-[14px] font-medium bg-white
            focus:border-primary focus:ring-1 focus:ring-primary/20 focus:shadow-sm
            peer placeholder-transparent
          `}
        />
        <label
          htmlFor={name}
          className={`
            absolute left-4 top-1.5 text-[12px] font-semibold text-gray-500 transition-all duration-200
            peer-placeholder-shown:top-4 peer-placeholder-shown:text-[14px] peer-placeholder-shown:font-medium
            peer-focus:top-1.5 peer-focus:text-[12px] peer-focus:font-semibold peer-focus:text-primary
          `}
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      </div>
      {error && <p className="text-red-500 text-[11px] mt-1 ml-1">{error}</p>}
    </div>
  );
};

export default InputField;
