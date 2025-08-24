import React from 'react';

/**
 * Profile Tab Component
 * Display and edit user profile information
 */
const ProfileTab = ({ user }) => {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Profile Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name
          </label>
          <div className="p-3 bg-gray-50 rounded-lg">{user?.name}</div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <div className="p-3 bg-gray-50 rounded-lg">{user?.email}</div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone
          </label>
          <div className="p-3 bg-gray-50 rounded-lg">
            {user?.phone || 'Not provided'}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Company
          </label>
          <div className="p-3 bg-gray-50 rounded-lg">
            {user?.company || 'Not provided'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileTab;