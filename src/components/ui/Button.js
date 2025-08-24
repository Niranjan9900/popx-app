import React from 'react';

/**
 * Button Component
 * Reusable button with multiple variants and states
 */
const Button = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  disabled = false, 
  className = '',
  loading = false 
}) => {
  const baseStyles = "w-full font-medium py-4 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center";
  
  const variants = {
    primary: "bg-purple-600 hover:bg-purple-700 text-white disabled:bg-purple-300",
    secondary: "bg-purple-200 hover:bg-purple-300 text-purple-800 disabled:bg-purple-100",
    gray: "bg-gray-400 hover:bg-gray-500 text-white disabled:bg-gray-300",
    outline: "border-2 border-purple-600 text-purple-600 hover:bg-purple-50 disabled:border-purple-300"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {loading ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
          Loading...
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;