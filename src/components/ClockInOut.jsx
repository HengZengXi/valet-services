import { useState, useEffect } from 'react';
import './ClockInOut.css';

function ClockInOut() {
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [currentShift, setCurrentShift] = useState(null);
  const [clockInTime, setClockInTime] = useState(null);
  const [elapsedTime, setElapsedTime] = useState(0);

  const todayShift = {
    id: 1,
    location: 'Marina Bay Hotel',
    address: '10 Bayfront Ave, Singapore',
    date: 'Today',
    timeSlot: '8:00 AM - 3:00 PM',
    rate: 15
  };

  const clockRecords = [
    {
      id: 1,
      date: 'Nov 29, 2024',
      location: 'Raffles Hotel',
      clockIn: '8:03 AM',
      clockOut: '3:05 PM',
      duration: '7h 2m',
      status: 'completed'
    },
    {
      id: 2,
      date: 'Nov 28, 2024',
      location: 'Sentosa Resort',
      clockIn: '4:02 PM',
      clockOut: '11:08 PM',
      duration: '7h 6m',
      status: 'completed'
    },
    {
      id: 3,
      date: 'Nov 27, 2024',
      location: 'Changi Airport',
      clockIn: '8:00 AM',
      clockOut: '2:58 PM',
      duration: '6h 58m',
      status: 'completed'
    },
  ];

  useEffect(() => {
    let timer;
    if (isClockedIn) {
      timer = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isClockedIn]);

  const handleClockIn = () => {
    const now = new Date();
    setIsClockedIn(true);
    setCurrentShift(todayShift);
    setClockInTime(now);
  };

  const handleClockOut = () => {
    const hours = Math.floor(elapsedTime / 3600);
    const minutes = Math.floor((elapsedTime % 3600) / 60);
    
    alert(`✅ Clocked out successfully!\nTotal time: ${hours}h ${minutes}m`);
    
    setIsClockedIn(false);
    setCurrentShift(null);
    setClockInTime(null);
    setElapsedTime(0);
  };

  const formatElapsedTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Clock In/Out</h1>
        <p className="text-gray">Track your working hours accurately</p>
      </div>

      <div className="clock-layout">
        <div className="clock-main">
          <div className="card clock-card">
            {!isClockedIn ? (
              <div className="clock-ready">
                <div className="clock-icon">⏰</div>
                <h2 className="clock-heading">Ready to Start?</h2>
                <p className="clock-subheading">Clock in to begin your shift</p>

                {todayShift && (
                  <div className="today-shift">
                    <h3 className="today-shift-title">Today's Shift</h3>
                    <div className="today-shift-details">
                      <div className="shift-detail">
                        <span className="detail-icon">📍</span>
                        <span>{todayShift.location}</span>
                      </div>
                      <div className="shift-detail">
                        <span className="detail-icon">⏰</span>
                        <span>{todayShift.timeSlot}</span>
                      </div>
                      <div className="shift-detail">
                        <span className="detail-icon">💵</span>
                        <span className="rate">${todayShift.rate}/hr</span>
                      </div>
                    </div>
                  </div>
                )}

                <button onClick={handleClockIn} className="btn-primary btn-large">
                  ✓ Clock In
                </button>
              </div>
            ) : (
              <div className="clock-active">
                <div className="clock-icon-active">⏰</div>
                <div className="pulse-indicator"></div>
                
                <h2 className="clock-heading-active">You're Clocked In!</h2>
                <p className="clock-subheading">Currently working at {currentShift.location}</p>

                <div className="timer-display">
                  <p className="timer-label">Elapsed Time</p>
                  <p className="timer-value">{formatElapsedTime(elapsedTime)}</p>
                  <div className="timer-info">
                    <div>
                      <p className="timer-info-label">Clock In</p>
                      <p className="timer-info-value clock-in">{clockInTime && formatTime(clockInTime)}</p>
                    </div>
                    <div>
                      <p className="timer-info-label">Expected Out</p>
                      <p className="timer-info-value clock-out">3:00 PM</p>
                    </div>
                  </div>
                </div>

                <button onClick={handleClockOut} className="btn-danger btn-large">
                  ✗ Clock Out
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="clock-sidebar">
          <div className="card sidebar-stat">
            <div className="sidebar-stat-header">
              <div className="sidebar-icon">📅</div>
              <h3>This Week</h3>
            </div>
            <p className="sidebar-value">32h</p>
            <p className="sidebar-trend">+5h from last week</p>
          </div>

          <div className="card sidebar-stat">
            <div className="sidebar-stat-header">
              <div className="sidebar-icon sidebar-icon-purple">📈</div>
              <h3>This Month</h3>
            </div>
            <p className="sidebar-value">156h</p>
            <p className="sidebar-subtitle">24 shifts completed</p>
          </div>

          <div className="card sidebar-stat">
            <div className="sidebar-stat-header">
              <div className="sidebar-icon sidebar-icon-green">✓</div>
              <h3>Avg. Duration</h3>
            </div>
            <p className="sidebar-value">7.2h</p>
            <p className="sidebar-subtitle">Per shift</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="section-title mb-3">Recent Clock Records</h2>
        <div className="records-list">
          {clockRecords.map((record) => (
            <div key={record.id} className="record-item">
              <div>
                <h3 className="record-location">{record.location}</h3>
                <p className="record-date">{record.date}</p>
              </div>
              <div className="record-right">
                <p className="record-duration">{record.duration}</p>
                <div className="record-times">
                  <span className="record-time clock-in">{record.clockIn}</span>
                  <span className="record-arrow">→</span>
                  <span className="record-time clock-out">{record.clockOut}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ClockInOut;