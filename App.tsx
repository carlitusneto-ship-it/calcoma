
import React, { useState, useEffect } from 'react';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashboard';
import { UserProfile } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAdminPanel, setShowAdminPanel] = useState(false); // Toggle for Admin/App view

  useEffect(() => {
    // Check local storage for existing session
    const savedUser = localStorage.getItem('calcule_e_coma_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      // If the saved user is admin, default to admin panel? No, default to App usually better, but let's see.
      // Let's keep default as App, they can switch.
    }
    setLoading(false);
  }, []);

  const handleOnboardingComplete = (profile: UserProfile) => {
    setUser(profile);
    if (profile.isAdmin) {
        setShowAdminPanel(true); // Direct to Admin panel on login
    }
    localStorage.setItem('calcule_e_coma_user', JSON.stringify(profile));
  };

  const handleUpdateUser = (updatedProfile: UserProfile) => {
    setUser(updatedProfile);
    localStorage.setItem('calcule_e_coma_user', JSON.stringify(updatedProfile));
  };

  const handleLogout = () => {
    setUser(null);
    setShowAdminPanel(false);
    localStorage.removeItem('calcule_e_coma_user');
  };

  if (loading) return null;

  return (
    <div className="antialiased text-gray-900 bg-gray-50 min-h-screen">
      {!user ? (
        <Onboarding onComplete={handleOnboardingComplete} />
      ) : showAdminPanel && user.isAdmin ? (
         <AdminDashboard 
            onLogout={handleLogout} 
            onOpenApp={() => setShowAdminPanel(false)} 
         />
      ) : (
        <Dashboard 
            user={user} 
            onLogout={handleLogout} 
            onUpdateUser={handleUpdateUser} 
            onOpenAdmin={() => setShowAdminPanel(true)}
        />
      )}
    </div>
  );
};

export default App;
