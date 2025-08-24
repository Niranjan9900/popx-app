import React from 'react';

/**
 * Page Layout Component
 * Standard page wrapper for consistent layout
 */
const PageLayout = ({ children, centered = true }) => {
  const baseStyles = "min-h-screen bg-gray-100 p-4";
  const centeredStyles = centered ? "flex items-center justify-center" : "pt-8";
  
  return (
    <div className={`${baseStyles} ${centeredStyles}`}>
      {children}
    </div>
  );
};

export default PageLayout;
