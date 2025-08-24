import React from 'react';
import { Button } from '../ui';

/**
 * Security Tab Component
 * Security settings and options
 */
const SecurityTab = () => {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Security Settings</h3>
      <div className="space-y-4">
        <Button variant="outline" className="w-auto">
          Change Password
        </Button>
        <Button variant="outline" className="w-auto">
          Two-Factor Authentication
        </Button>
        <Button variant="outline" className="w-auto">
          Login History
        </Button>
      </div>
    </div>
  );
};

export default SecurityTab;