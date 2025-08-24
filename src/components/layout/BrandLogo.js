import React from 'react';

/**
 * Brand Logo Component
 * PopX brand logo
 */
const BrandLogo = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-12 h-12 text-lg',
    md: 'w-16 h-16 text-xl',
    lg: 'w-20 h-20 text-2xl'
  };

  return (
    <div className={`${sizeClasses[size]} bg-purple-600 rounded-full mx-auto flex items-center justify-center`}>
      <span className="text-white font-bold">PX</span>
    </div>
  );
};

export default BrandLogo;