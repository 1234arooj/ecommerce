import React from 'react';
import { FiAlertCircle, FiXCircle, FiInfo, FiAlertTriangle } from 'react-icons/fi';

const ErrorMessage = ({ 
  message, 
  type = 'error', 
  onRetry,
  onClose,
  showIcon = true 
}) => {
  
  // Different styles based on type
  const styles = {
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-700',
      icon: <FiXCircle className="text-red-500 text-xl" />
    },
    warning: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      text: 'text-yellow-700',
      icon: <FiAlertTriangle className="text-yellow-500 text-xl" />
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-700',
      icon: <FiInfo className="text-blue-500 text-xl" />
    },
    success: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-700',
      icon: <FiAlertCircle className="text-green-500 text-xl" />
    }
  };

  const currentStyle = styles[type] || styles.error;

  return (
    <div className={`${currentStyle.bg} border ${currentStyle.border} rounded-lg p-4 mb-4 relative`}>
      <div className="flex items-start">
        {showIcon && (
          <div className="flex-shrink-0 mr-3">
            {currentStyle.icon}
          </div>
        )}
        
        <div className="flex-1">
          <p className={`${currentStyle.text} font-medium`}>
            {message}
          </p>
          
          {onRetry && (
            <button
              onClick={onRetry}
              className="mt-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
            >
              Try Again →
            </button>
          )}
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
          >
            <FiXCircle size={18} />
          </button>
        )}
      </div>
    </div>
  );
};

// Specialized components for common use cases
export const ApiError = ({ error, onRetry }) => {
  const message = error?.response?.data?.message || error?.message || 'Something went wrong!';
  return <ErrorMessage message={message} type="error" onRetry={onRetry} />;
};

export const NetworkError = ({ onRetry }) => (
  <ErrorMessage 
    message="Network error. Please check your internet connection." 
    type="warning" 
    onRetry={onRetry} 
  />
);

export const NotFoundError = ({ resource = 'Page' }) => (
  <ErrorMessage 
    message={`${resource} not found.`} 
    type="info" 
  />
);

export default ErrorMessage;