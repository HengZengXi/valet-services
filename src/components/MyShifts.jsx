import { useState } from 'react';
import './MyShifts.css';

function MyShifts() {
  const [shifts, setShifts] = useState([
    {
      id: 1,
      location: 'Marina Bay Hotel',
      address: '10 Bayfront Ave',
      date: 'Dec 1, 2024',
      timeSlot: '8:00 AM - 3:00 PM',
      status: 'confirmed',
      clockIn: null,
      clockOut: null,
      rate: 15,
      colleagues: ['John D.', 'Sarah K.', 'Mike L.']
    },
    {
      id: 2,
      location: 'Raffles Convention',
      address: '1 Beach Road',
      date: 'Dec 1, 2024',
      timeSlot: '4:00 PM - 11:00 PM',
      status: 'confirmed',
      clockIn: null,
      clockOut: null,
      rate: 18,
      colleagues: ['Emma W.', 'David C.']
    },
    {
      id: 3,
      location: 'Sentosa Resort',
      address: '8 Sentosa Gateway',
      date: 'Dec 2, 2024',
      timeSlot: '8:00 AM - 3:00 PM',
      status: 'pending',
      clockIn: null,
      clockOut: null,
      rate: 16,
      colleagues: ['Lisa T.']
    },
    {
      id: 4,
      location: 'Changi Airport T3',
      address: 'Airport Boulevard',
      date: 'Nov 28, 2024',
      timeSlot: '8:00 AM - 3:00 PM',
      status: 'completed',
      clockIn: '8:05 AM',
      clockOut: '3:02 PM',
      rate: 20,
      colleagues: ['Alex B.', 'Nina P.']
    },
  ]);

  const [filter, setFilter] = useState('upcoming');
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedShift, setSelectedShift] = useState(null);

  const handleCancelShift = (shiftId) => {
    setSelectedShift(shiftId);
    setShowCancelModal(true);
  };

  const confirmCancel = () => {
    setShifts(shifts.filter(shift => shift.id !== selectedShift));
    setShowCancelModal(false);
    setSelectedShift(null);
    alert('❌ Shift cancelled successfully');
  };

  const filteredShifts = shifts.filter(shift => {
    if (filter === 'upcoming') return shift.status === 'confirmed' || shift.status === 'pending';
    if (filter === 'completed') return shift.status === 'completed';
    return true;
  });

  const getStatusClass = (status) => {
    switch (status) {
      case 'confirmed': return 'badge-green';
      case 'pending': return 'badge-yellow';
      case 'completed': return 'badge-blue';
      default: return 'badge';
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">My Shifts</h1>
        <p className="text-gray">Manage your booked shifts and view history</p>
      </div>

      <div className="stats-grid mb-3">
        <div className="stat-card card">
          <div className="stat-icon-small">✓</div>
          <div>
            <p className="stat-label">Upcoming</p>
            <p className="stat-value">
              {shifts.filter(s => s.status === 'confirmed' || s.status === 'pending').length}
            </p>
          </div>
        </div>

        <div className="stat-card card">
          <div className="stat-icon-small stat-icon-blue">📅</div>
          <div>
            <p className="stat-label">Completed</p>
            <p className="stat-value">
              {shifts.filter(s => s.status === 'completed').length}
            </p>
          </div>
        </div>

        <div className="stat-card card">
          <div className="stat-icon-small stat-icon-purple">⏰</div>
          <div>
            <p className="stat-label">Total Hours</p>
            <p className="stat-value">156h</p>
          </div>
        </div>
      </div>

      <div className="filter-buttons">
        {['upcoming', 'completed', 'all'].map((filterType) => (
          <button
            key={filterType}
            onClick={() => setFilter(filterType)}
            className={`filter-btn ${filter === filterType ? 'filter-btn-active' : ''}`}
          >
            {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
          </button>
        ))}
      </div>

      <div className="shifts-list">
        {filteredShifts.map((shift) => (
          <div key={shift.id} className="shift-card card">
            <div className="shift-main">
              <div className="shift-info">
                <div className="shift-header-row">
                  <div>
                    <h3 className="shift-title">{shift.location}</h3>
                    <p className="shift-subtitle">📍 {shift.address}</p>
                  </div>
                  <span className={`badge ${getStatusClass(shift.status)}`}>
                    {shift.status.toUpperCase()}
                  </span>
                </div>

                <div className="shift-details-grid">
                  <div className="shift-detail">
                    <span className="detail-icon">📅</span>
                    <span>{shift.date}</span>
                  </div>
                  <div className="shift-detail">
                    <span className="detail-icon">⏰</span>
                    <span>{shift.timeSlot}</span>
                  </div>
                  <div className="shift-detail">
                    <span className="detail-icon">💵</span>
                    <span className="rate">${shift.rate}/hr</span>
                  </div>
                </div>

                {shift.clockIn && (
                  <div className="clock-times">
                    <div className="clock-time">
                      <span className="clock-label">Clock In:</span>
                      <span className="clock-value clock-in">{shift.clockIn}</span>
                    </div>
                    <div className="clock-time">
                      <span className="clock-label">Clock Out:</span>
                      <span className="clock-value clock-out">{shift.clockOut}</span>
                    </div>
                  </div>
                )}

                <div className="colleagues">
                  <span className="colleagues-label">👥 Working with:</span>
                  <div className="colleagues-list">
                    {shift.colleagues.map((colleague, idx) => (
                      <span key={idx} className="colleague-tag">{colleague}</span>
                    ))}
                  </div>
                </div>
              </div>

              {shift.status !== 'completed' && (
                <div className="shift-actions">
                  <button className="btn-secondary">
                    ✏️ Modify
                  </button>
                  <button
                    onClick={() => handleCancelShift(shift.id)}
                    className="btn-danger"
                  >
                    🗑️ Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {showCancelModal && (
        <div className="modal-overlay" onClick={() => setShowCancelModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-icon">❌</div>
              <h3 className="modal-title">Cancel Shift?</h3>
            </div>
            <p className="modal-text">
              Are you sure you want to cancel this shift? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                onClick={() => setShowCancelModal(false)}
                className="btn-secondary"
              >
                Keep Shift
              </button>
              <button
                onClick={confirmCancel}
                className="btn-danger"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyShifts;