import './Dashboard.css';

function Dashboard({ user, setCurrentView }) {
  const stats = [
    { label: 'Total Shifts', value: '24', icon: '📅', trend: '+12%' },
    { label: 'Hours Worked', value: '156', icon: '⏰', trend: '+8%' },
    { label: 'Active Jobs', value: '3', icon: '💼', trend: '+2' },
    { label: 'This Week', value: '32h', icon: '📈', trend: '+5h' },
  ];

  const upcomingShifts = [
    { id: 1, location: 'Marina Bay Hotel', date: 'Today', time: '8:00 AM - 3:00 PM', status: 'upcoming' },
    { id: 2, location: 'Raffles Convention', date: 'Tomorrow', time: '4:00 PM - 11:00 PM', status: 'upcoming' },
    { id: 3, location: 'Sentosa Resort', date: 'Dec 2', time: '8:00 AM - 3:00 PM', status: 'pending' },
  ];

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">
          Welcome back, <span className="highlight">{user.name}</span>! 👋
        </h1>
        <p className="text-gray">Here's your valet dashboard overview</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <div key={idx} className="stat-card card">
            <div className="stat-header">
              <div className="stat-icon">{stat.icon}</div>
              <span className="badge badge-green">{stat.trend}</span>
            </div>
            <p className="stat-label">{stat.label}</p>
            <p className="stat-value">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="quick-actions">
        <button onClick={() => setCurrentView('jobs')} className="action-card card">
          <div className="action-header">
            <div className="action-icon">💼</div>
            <div>
              <h3 className="action-title">Browse Jobs</h3>
              <p className="action-subtitle">Find available shifts</p>
            </div>
          </div>
          <p className="action-info">8 new jobs available</p>
        </button>

        <button onClick={() => setCurrentView('myshifts')} className="action-card card">
          <div className="action-header">
            <div className="action-icon action-icon-green">📅</div>
            <div>
              <h3 className="action-title">My Shifts</h3>
              <p className="action-subtitle">Manage bookings</p>
            </div>
          </div>
          <p className="action-info">3 upcoming shifts</p>
        </button>

        <button onClick={() => setCurrentView('clockin')} className="action-card card">
          <div className="action-header">
            <div className="action-icon action-icon-orange">⏰</div>
            <div>
              <h3 className="action-title">Clock In/Out</h3>
              <p className="action-subtitle">Track your time</p>
            </div>
          </div>
          <p className="action-info">Not clocked in</p>
        </button>
      </div>

      <div className="card">
        <div className="section-header">
          <h2 className="section-title">Upcoming Shifts</h2>
          <button onClick={() => setCurrentView('myshifts')} className="link-button">
            View All →
          </button>
        </div>

        <div className="shifts-list">
          {upcomingShifts.map((shift) => (
            <div key={shift.id} className="shift-item">
              <div className="shift-content">
                <div className="shift-icon">📍</div>
                <div>
                  <h3 className="shift-location">{shift.location}</h3>
                  <p className="shift-time">{shift.time}</p>
                </div>
              </div>
              <div className="shift-meta">
                <p className="shift-date">{shift.date}</p>
                <span className={`badge ${shift.status === 'upcoming' ? 'badge-green' : 'badge-yellow'}`}>
                  {shift.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;