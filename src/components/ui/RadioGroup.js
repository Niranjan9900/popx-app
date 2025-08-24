import React from 'react';

/**
 * Radio Group Component
 * Radio button group with label and options
 */
const RadioGroup = ({ 
  label, 
  name, 
  options, 
  value, 
  onChange, 
  required = false 
}) => {
  return (
    <div className="space-y-3">
      <label className="block text-gray-900 text-sm font-medium">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="flex space-x-6">
        {options.map((option) => (
          <label key={option.value} className="flex items-center cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={onChange}
              className="mr-2 text-purple-600 focus:ring-purple-500"
            />
            <span className="text-gray-700">{option.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default RadioGroup;