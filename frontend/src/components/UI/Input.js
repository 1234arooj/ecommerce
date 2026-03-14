import React, { useState } from 'react';
import { FiEye, FiEyeOff, FiAlertCircle } from 'react-icons/fi';

const Input = ({
  type = 'text',
  label,
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  touched,
  required = false,
  disabled = false,
  icon: Icon,
  className = '',
  ...props
}) => {
  
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // Determine input type (for password toggle)
  const inputType = type === 'password' 
    ? (showPassword ? 'text' : 'password')
    : type;

  // Show error only if field has error and was touched
  const showError = error && touched;

  return (
    <div className="mb-4">
      {/* Label */}
      {label && (
        <label 
          htmlFor={name}
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* Input wrapper */}
      <div className="relative">
        {/* Left Icon */}
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon className={`h-5 w-5 ${showError ? 'text-red-400' : 'text-gray-400'}`} />
          </div>
        )}

        {/* Input field */}
        <input
          id={name}
          name={name}
          type={inputType}
          value={value}
          onChange={onChange}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          onFocus={() => setIsFocused(true)}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={`
            w-full 
            ${Icon ? 'pl-10' : 'pl-4'} 
            ${type === 'password' ? 'pr-12' : 'pr-4'}
            py-3 
            border rounded-lg 
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-opacity-50
            ${showError 
              ? 'border-red-300 focus:border-red-500 focus:ring-red-200' 
              : isFocused 
                ? 'border-blue-500 focus:ring-blue-200' 
                : 'border-gray-300 hover:border-gray-400'
            }
            ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}
            ${className}
          `}
          {...props}
        />

        {/* Password toggle button */}
        {type === 'password' && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
          >
            {showPassword ? (
              <FiEyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
            ) : (
              <FiEye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
            )}
          </button>
        )}
      </div>

      {/* Error message */}
      {showError && (
        <div className="flex items-center mt-1 text-sm text-red-600">
          <FiAlertCircle className="mr-1" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

// Specialized input components
export const TextInput = (props) => <Input type="text" {...props} />;
export const EmailInput = (props) => <Input type="email" {...props} />;
export const PasswordInput = (props) => <Input type="password" {...props} />;
export const NumberInput = (props) => <Input type="number" {...props} />;

export default Input;