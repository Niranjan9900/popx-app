import React from 'react';
import { Button, Card } from '../components/ui';
import { PageLayout, BrandLogo } from '../components/layout';

/**
 * Welcome Page Component
 * Landing page with brand introduction and navigation options
 */
const WelcomePage = ({ onNavigate }) => {
  return (
    <PageLayout>
      <Card className="w-full max-w-md text-center">
        {/* Brand Section */}
        <div className="mb-8">
          <BrandLogo size="lg" />
          <h1 className="text-3xl font-bold text-gray-900 mt-4 mb-3">
            Welcome to PopX
          </h1>
          <p className="text-gray-600 text-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, 
            sed do eiusmod tempor incididunt.
          </p>
        </div>
        
        {/* Action Buttons */}
        <div className="space-y-4">
          <Button onClick={() => onNavigate('create-account')}>
            Create Account
          </Button>
          
          <Button 
            variant="secondary" 
            onClick={() => onNavigate('signin')}
          >
            Already Registered? Login
          </Button>
        </div>

        {/* Terms Notice */}
        <div className="mt-8">
          <p className="text-xs text-gray-500">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </Card>
    </PageLayout>
  );
};

export default WelcomePage;