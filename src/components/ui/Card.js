import React from 'react';

/**
 * Card Component
 * Container wrapper with consistent styling
 */
const Card = ({ children, className = '' }) => {
  return (
    <div className={`bg-white rounded-lg shadow-lg p-8 ${className}`}>
      {children}
    </div>
  );
};

export default Card;