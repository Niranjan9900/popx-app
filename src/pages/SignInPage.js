import React, { useState } from 'react';
import { Button, Card, Input } from '../components/ui';
import { PageLayout, BackButton } from '../components/layout';

/**
 * Sign In Page Component
 * User login form with authentication
 */
const SignInPage = ({ onNavigate, onUserLogin }) => {
  // Form state management
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Form validation logic
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    }
    
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (!validateForm()) return;
    
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const user = {
        name: 'Niranjan Kottala',
        email: 'kottalaniranjan990@gmail.com',
        phone: '+91 9876543210',
        company: 'Tech Solutions Inc.',
        isAgency: false,
        avatar: 'https://via.placeholder.com/80/80'
      };
      
      onUserLogin(user);
      onNavigate('account-settings');
      setLoading(false);
    }, 1000);
  };

  return (
    <PageLayout>
      <Card className="w-full max-w-md">
        {/* Header Section */}
        <div className="mb-6">
          <BackButton onClick={() => onNavigate('welcome')} />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Sign in to your PopX account
          </h1>
          <p className="text-gray-600">
            Welcome back! Please enter your credentials.
          </p>
        </div>
        
        {/* Login Form */}
        <div className="space-y-4">
          <Input
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Enter your email address"
            required
            error={errors.email}
          />

          <Input
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleInputChange}
            placeholder="Enter your password"
            required
            error={errors.password}
          />

          {/* Additional Options */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="mr-2 rounded" />
              <span className="text-gray-600">Remember me</span>
            </label>
            <button className="text-purple-600 hover:text-purple-700">
              Forgot password?
            </button>
          </div>

          <div className="pt-4">
            <Button 
              variant="gray"
              onClick={handleSubmit}
              loading={loading}
            >
              Login
            </Button>
          </div>
        </div>

        {/* Footer Link */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <button 
              onClick={() => onNavigate('create-account')}
              className="text-purple-600 hover:text-purple-700 font-medium"
            >
              Create one
            </button>
          </p>
        </div>
      </Card>
    </PageLayout>
  );
};

export default SignInPage;