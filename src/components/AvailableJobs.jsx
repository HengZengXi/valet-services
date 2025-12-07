import { useState } from 'react';
import './AvailableJobs.css';

function AvailableJobs() {
  const [jobs, setJobs] = useState([
    {
      id: 1,
      location: 'Marina Bay Sands',
      address: '10 Bayfront Ave, Singapore',
      date: 'Dec 1, 2024',
      timeSlot: '8:00 AM - 3:00 PM',
      slots: { filled: 2, total: 6 },
      rate: 15,
      requirements: ['Smart attire', 'Valid license'],
      status: 'available'
    },
    {
      id: 2,
      location: 'Raffles Hotel',
      address: '1 Beach Road, Singapore',
      date: 'Dec 1, 2024',
      timeSlot: '4:00 PM - 11:00 PM',
      slots: { filled: 5, total: 6 },
      rate: 18,
      requirements: ['Experience required', 'Professional demeanor'],
      status: 'available'
    },
    {
      id: 3,
      location: 'Sentosa Resort World',
      address: '8 Sentosa Gateway, Singapore',
      date: 'Dec 2, 2024',
      timeSlot: '8:00 AM - 3:00 PM',
      slots: { filled: 6, total: 6 },
      rate: 16,
      requirements: ['Weekend shift', 'Bilingual preferred'],
      status: 'full'
    },
    {
      id: 4,
      location: 'Changi Airport Terminal 3',
      address: 'Airport Boulevard, Singapore',
      date: 'Dec 2, 2024',
      timeSlot: '4:00 PM - 11:00 PM',
      slots: { filled: 1, total: 8 },
      rate: 20,
      requirements: ['Airport clearance', 'Night shift'],
      status: 'available'
    }
  ]);

  const [filter, setFilter] = useState('all');

  const handleBookJob = (jobId) => {
    setJobs(jobs.map(job => {
      if (job.id === jobId && job.status === 'available') {
        const newFilled = job.slots.filled + 1;
        return {
          ...job,
          slots: { ...job.slots, filled: newFilled },
          status: newFilled >= job.slots.total ? 'full' : 'available'
        };
      }
      return job;
    }));
    alert('✅ Shift booked successfully!');
  };

  const filteredJobs = jobs.filter(job => {
    if (filter === 'all') return true;
    if (filter === 'available') return job.status === 'available';
    if (filter === 'full') return job.status === 'full';
    return true;
  });

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Available Jobs</h1>
        <p className="text-gray">Browse and book your next shift</p>
      </div>

      <div className="filter-buttons">
        {['all', 'available', 'full'].map((filterType) => (
          <button
            key={filterType}
            onClick={() => setFilter(filterType)}
            className={`filter-btn ${filter === filterType ? 'filter-btn-active' : ''}`}
          >
            {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
          </button>
        ))}
      </div>

      <div className="jobs-grid">
        {filteredJobs.map((job) => {
          const isFull = job.slots.filled >= job.slots.total;
          const slotsPercentage = (job.slots.filled / job.slots.total) * 100;

          return (
            <div key={job.id} className="job-card card">
              <div className="job-header">
                <div>
                  <h3 className="job-title">{job.location}</h3>
                  <p className="job-address">📍 {job.address}</p>
                </div>
                <span className={`badge ${isFull ? 'badge-red' : 'badge-green'}`}>
                  {isFull ? 'FULL' : 'AVAILABLE'}
                </span>
              </div>

              <div className="job-details">
                <div className="job-detail">
                  <span className="detail-icon">📅</span>
                  <span>{job.date}</span>
                </div>
                <div className="job-detail">
                  <span className="detail-icon">⏰</span>
                  <span>{job.timeSlot}</span>
                </div>
                <div className="job-detail">
                  <span className="detail-icon">💵</span>
                  <span className="rate">${job.rate}/hr</span>
                </div>
                <div className="job-detail">
                  <span className="detail-icon">👥</span>
                  <span>{job.slots.filled}/{job.slots.total} filled</span>
                </div>
              </div>

              <div className="progress-bar">
                <div
                  className={`progress-fill ${slotsPercentage >= 80 ? 'progress-red' : ''}`}
                  style={{ width: `${slotsPercentage}%` }}
                ></div>
              </div>

              <div className="requirements">
                <p className="requirements-label">Requirements:</p>
                <div className="requirements-tags">
                  {job.requirements.map((req, idx) => (
                    <span key={idx} className="requirement-tag">{req}</span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleBookJob(job.id)}
                disabled={isFull}
                className={`btn-primary btn-full ${isFull ? 'btn-disabled' : ''}`}
              >
                {isFull ? '👥 Fully Booked' : '✓ Book This Shift'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AvailableJobs;