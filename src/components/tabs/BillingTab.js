import React from 'react';
import { Button } from '../ui';

/**
 * Billing Tab Component
 * Billing information and payment methods
 */
const BillingTab = () => {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Billing Information</h3>
      <div className="p-6 bg-gray-50 rounded-lg">
        <p className="text-gray-600 mb-4">No billing information available.</p>
        <Button variant="primary" className="w-auto">
          Add Payment Method
        </Button>
      </div>
    </div>
  );
};

export default BillingTab;
