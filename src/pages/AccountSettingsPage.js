import React, { useState } from 'react';
import { Button, Card, Avatar } from '../components/ui';
import { PageLayout } from '../components/layout';
import { ProfileTab, SecurityTab, PreferencesTab, BillingTab } from '../components/tabs';

/**
 * Account Settings Page Component
 * User profile management with tabbed interface
 */
const AccountSettingsPage = ({ user, onNavigate, onLogout }) => {
  const [activeTab, setActiveTab] = useState('profile');

  // Tab configuration
  const tabs = [
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'security', label: 'Security', icon: '🔒' },
    { id: 'preferences', label: 'Preferences', icon: '⚙️' },
    { id: 'billing', label: 'Billing', icon: '💳' }
  ];

  // Handle user logout
  const handleLogout = () => {
    onLogout();
    onNavigate('welcome');
  };

  return (
    <PageLayout centered={false}>
      <div className="w-full max-w-4xl mx-auto">
        <Card>
          {/* Page Header */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Account Settings</h1>
            <Button 
              variant="outline" 
              onClick={handleLogout}
              className="w-auto px-6 py-2"
            >
              Logout
            </Button>
          </div>
          
          {/* User Profile Header */}
          <div className="flex items-start space-x-6 mb-8 p-6 bg-gray-50 rounded-lg">
            <Avatar 
              src={user?.avatar} 
              alt={user?.name} 
              size="xl" 
              online={true} 
            />
            
            <div className="flex-1">
              <h2 className="text-2xl font-semibold text-gray-900 mb-1">
                {user?.name || 'Niranjan Kottala'}
              </h2>
              <p className="text-gray-600 mb-2">
                {user?.email || 'kottalaniranjan990@gmail.com'}
              </p>
              {user?.phone && (
                <p className="text-gray-600 mb-2">{user.phone}</p>
              )}
              {user?.company && (
                <p className="text-sm text-purple-600 font-medium">
                  {user.company} {user?.isAgency && '• Agency'}
                </p>
              )}
              
              <div className="mt-4">
                <Button variant="outline" className="w-auto px-4 py-2 text-sm">
                  Edit Profile
                </Button>
              </div>
            </div>
          </div>

          {/* User Description */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">About</h3>
            <p className="text-gray-700 leading-relaxed">
              Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod 
              Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam Voluptua.
            </p>
          </div>

          <hr className="border-gray-200 mb-8" />

          {/* Navigation Tabs */}
          <div className="border-b border-gray-200 mb-6">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-purple-500 text-purple-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="min-h-96">
            {activeTab === 'profile' && <ProfileTab user={user} />}
            {activeTab === 'security' && <SecurityTab />}
            {activeTab === 'preferences' && <PreferencesTab />}
            {activeTab === 'billing' && <BillingTab />}
          </div>
        </Card>
      </div>
    </PageLayout>
  );
};

export default AccountSettingsPage;