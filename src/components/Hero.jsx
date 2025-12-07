import { useState } from 'react';
import './Hero.css';

function Hero({ onLogin }) {
  const [showLogin, setShowLogin] = useState(false);
  const [name, setName] = useState('');

  const handleQuickLogin = () => {
    onLogin({
      id: 1,
      name: name || 'John Doe',
      role: 'Valet Staff',
      email: 'john@valetpro.com'
    });
  };

  return (
    <div className="hero">
      <div className="hero-bg"></div>
      
      <div className="hero-content">
        <div className="hero-logo">🚗</div>
        
        <h1 className="hero-title">ValetPro</h1>
        
        <p className="hero-subtitle">Professional Valet Management System</p>
        
        <p className="hero-description">
          Streamline your valet operations. Book shifts, clock in/out, and manage your schedule all in one place.
        </p>

        <div className="features-grid">
          {[
            { icon: '💼', label: 'Book Shifts' },
            { icon: '⏰', label: 'Clock In/Out' },
            { icon: '📍', label: 'Track Locations' },
            { icon: '👥', label: 'Team View' },
          ].map((feature, idx) => (
            <div key={idx} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <p className="feature-label">{feature.label}</p>
            </div>
          ))}
        </div>

        {!showLogin ? (
          <button onClick={() => setShowLogin(true)} className="btn-primary btn-large">
            Get Started →
          </button>
        ) : (
          <div className="login-card">
            <h3 className="login-title">✨ Quick Login</h3>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="login-input"
            />
            <button onClick={handleQuickLogin} className="btn-primary btn-full">
              Login as Valet
            </button>
            <p className="login-note">Demo mode - No authentication required</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Hero;