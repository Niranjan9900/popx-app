import React from 'react';

/**
 * Back Button Component
 * Navigation back button
 */
const BackButton = ({ onClick, className = '' }) => {
  return (
    <button 
      onClick={onClick}
      className={`text-purple-600 hover:text-purple-700 mb-4 flex items-center ${className}`}
    >
      <span className="mr-1">←</span> Back
    </button>
  );
};

export default BackButton;