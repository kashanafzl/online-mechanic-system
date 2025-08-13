import React, { useEffect, useState } from 'react';
import './Lawyerdashboard.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function MechAdminDashboard() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const storedRequests = JSON.parse(localStorage.getItem('mechanicRequests')) || [];
    setRequests(storedRequests);
  }, []);

  const handleDecision = (id, decision) => {
    const updated = requests.map((req) =>
      req.id === id ? { ...req, status: decision } : req
    );
    setRequests(updated);
    localStorage.setItem('mechanicRequests', JSON.stringify(updated));
    toast.success(`Request marked as ${decision}`, { position: 'top-center' });
  };

  return (
    <div className="lawyer-dashboard">
      <ToastContainer />
      <h2>🛠️ Mechanic Service Requests</h2>

      {requests.length === 0 ? (
        <p style={{ textAlign: 'center', marginTop: '20px' }}>No mechanic requests yet.</p>
      ) : (
        <div className="case-list">
          {requests.map((req) => (
            <div key={req.id} className="case-card">
              <h3>{req.userName}</h3>
              <p><strong>Phone:</strong> {req.phone}</p>
              <p><strong>Vehicle Type:</strong> {req.vehicleType}</p>
              <p><strong>Location:</strong> {req.location}</p>
              <p><strong>Urgency:</strong> {req.urgency}</p>
              <p><strong>Description:</strong> {req.issueDescription}</p>
              <p><strong>Status:</strong> <span className={`status ${req.status}`}>{req.status}</span></p>

              {req.status === 'Pending' && (
                <div className="btn-group">
                  <button onClick={() => handleDecision(req.id, 'Accepted')} className="btn accept">✅ Accept</button>
                  <button onClick={() => handleDecision(req.id, 'Declined')} className="btn decline">❌ Decline</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
