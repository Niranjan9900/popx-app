import React from 'react';

/**
 * Avatar Component
 * User profile picture with online status indicator
 */
const Avatar = ({ 
  src, 
  alt = "User Avatar", 
  size = 'lg', 
  online = false 
}) => {
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-20 h-20',
    xl: 'w-24 h-24'
  };

  return (
    <div className="relative">
      <div className={`${sizeClasses[size]} bg-gray-300 rounded-full overflow-hidden`}>
        <img 
          src={src || 'https://via.placeholder.com/80/80'} 
          alt={alt} 
          className="w-full h-full object-cover"
        />
      </div>
      {online && (
        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center border-2 border-white">
          <div className="w-3 h-3 bg-white rounded-full"></div>
        </div>
      )}
    </div>
  );
};

export default Avatar;