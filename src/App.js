import React, { useState } from 'react';
import './App.css';

// Import pages
import WelcomePage from './pages/WelcomePage';
import CreateAccountPage from './pages/CreateAccountPage';
import SignInPage from './pages/SignInPage';
import AccountSettingsPage from './pages/AccountSettingsPage';

/**
 * PopX Application
 * Main application component with routing and state management
 */
const App = () => {
  // Application state
  const [currentPage, setCurrentPage] = useState('welcome');
  const [user, setUser] = useState(null);

  // Navigation handler
  const handleNavigation = (page) => {
    setCurrentPage(page);
  };

  // User creation handler
  const handleUserCreate = (userData) => {
    setUser(userData);
  };

  // User login handler
  const handleUserLogin = (userData) => {
    setUser(userData);
  };

  // User logout handler
  const handleLogout = () => {
    setUser(null);
  };

  // Page routing
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'welcome':
        return <WelcomePage onNavigate={handleNavigation} />;
        
      case 'create-account':
        return (
          <CreateAccountPage 
            onNavigate={handleNavigation} 
            onUserCreate={handleUserCreate}
          />
        );
        
      case 'signin':
        return (
          <SignInPage 
            onNavigate={handleNavigation} 
            onUserLogin={handleUserLogin}
          />
        );
        
      case 'account-settings':
        return (
          <AccountSettingsPage 
            user={user}
            onNavigate={handleNavigation} 
            onLogout={handleLogout}
          />
        );
        
      default:
        return <WelcomePage onNavigate={handleNavigation} />;
    }
  };

  return (
    <div className="font-sans antialiased">
      {renderCurrentPage()}
    </div>
  );
};

export default App;