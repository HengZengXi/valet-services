import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import AvailableJobs from './components/AvailableJobs';
import MyShifts from './components/MyShifts';
import ClockInOut from './components/ClockInOut';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('hero');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setCurrentView('hero');
  };

  return (
    <div className="app">
      {isLoggedIn && (
        <Navbar 
          user={user} 
          currentView={currentView} 
          setCurrentView={setCurrentView}
          onLogout={handleLogout}
        />
      )}
      
      <main>
        {currentView === 'hero' && !isLoggedIn && (
          <Hero onLogin={handleLogin} />
        )}
        
        {isLoggedIn && currentView === 'dashboard' && (
          <Dashboard user={user} setCurrentView={setCurrentView} />
        )}
        
        {isLoggedIn && currentView === 'jobs' && (
          <AvailableJobs />
        )}
        
        {isLoggedIn && currentView === 'myshifts' && (
          <MyShifts />
        )}
        
        {isLoggedIn && currentView === 'clockin' && (
          <ClockInOut />
        )}
      </main>
    </div>
  );
}

export default App;