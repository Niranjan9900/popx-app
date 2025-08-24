import React from 'react';

/**
 * Preferences Tab Component
 * User preferences and settings
 */
const PreferencesTab = () => {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Preferences</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between py-3">
          <span className="text-gray-700">Email Notifications</span>
          <input type="checkbox" defaultChecked className="rounded" />
        </div>
        <div className="flex items-center justify-between py-3">
          <span className="text-gray-700">SMS Notifications</span>
          <input type="checkbox" className="rounded" />
        </div>
        <div className="flex items-center justify-between py-3">
          <span className="text-gray-700">Dark Mode</span>
          <input type="checkbox" className="rounded" />
        </div>
      </div>
    </div>
  );
};

export default PreferencesTab;