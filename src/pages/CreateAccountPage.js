import React, { useState } from 'react';
import { Button, Card, Input, RadioGroup } from '../components/ui';
import { PageLayout, BackButton } from '../components/layout';

/**
 * Create Account Page Component
 * User registration form with validation
 */
const CreateAccountPage = ({ onNavigate, onUserCreate }) => {
  // Form state management
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: 'No'
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Form validation logic
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email format is invalid';
    }
    
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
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
        name: formData.fullName,
        email: formData.email,
        phone: formData.phoneNumber,
        company: formData.companyName,
        isAgency: formData.isAgency === 'Yes',
        avatar: 'https://via.placeholder.com/80/80'
      };
      
      onUserCreate(user);
      onNavigate('account-settings');
      setLoading(false);
    }, 1500);
  };

  const agencyOptions = [
    { value: 'Yes', label: 'Yes' },
    { value: 'No', label: 'No' }
  ];

  return (
    <PageLayout>
      <Card className="w-full max-w-md">
        {/* Header Section */}
        <div className="mb-6">
          <BackButton onClick={() => onNavigate('welcome')} />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Create your PopX account
          </h1>
          <p className="text-gray-600">
            Join thousands of users already using PopX
          </p>
        </div>
        
        {/* Registration Form */}
        <div className="space-y-4">
          <Input
            label="Full Name"
            name="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            placeholder="Enter your full name"
            required
            error={errors.fullName}
          />

          <Input
            label="Phone Number"
            name="phoneNumber"
            type="tel"
            value={formData.phoneNumber}
            onChange={handleInputChange}
            placeholder="Enter phone number"
            required
            error={errors.phoneNumber}
          />

          <Input
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Enter email address"
            required
            error={errors.email}
          />

          <Input
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleInputChange}
            placeholder="Create a strong password"
            required
            error={errors.password}
          />

          <Input
            label="Company Name"
            name="companyName"
            value={formData.companyName}
            onChange={handleInputChange}
            placeholder="Enter company name (optional)"
          />

          <RadioGroup
            label="Are you an Agency?"
            name="isAgency"
            options={agencyOptions}
            value={formData.isAgency}
            onChange={handleInputChange}
            required
          />

          <div className="pt-4">
            <Button 
              onClick={handleSubmit}
              loading={loading}
            >
              Create Account
            </Button>
          </div>
        </div>

        {/* Footer Link */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <button 
              onClick={() => onNavigate('signin')}
              className="text-purple-600 hover:text-purple-700 font-medium"
            >
              Sign in
            </button>
          </p>
        </div>
      </Card>
    </PageLayout>
  );
};

export default CreateAccountPage;